"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MoveUpRight,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Project = {
  id: string;
  number: string;
  short: string;
  title: string;
  discipline: string;
  statement: string;
  result: string;
  signal: string;
  stack: string[];
  color: string;
  secondary: string;
  href: string;
};

const projects: Project[] = [
  {
    id: "forecast",
    number: "01",
    short: "DUBLIN / MOTION",
    title: "Bike availability, predicted before the station empties.",
    discipline: "FORECASTING SYSTEM",
    statement:
      "A temporal modeling experiment built around 163K+ real journeys, feature engineering, and the operational question that actually matters: what will be available next?",
    result: "MAE 4.81 / R2 0.61",
    signal: "163,000+ rows",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    color: "#d9ff43",
    secondary: "#4dffb8",
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
  },
  {
    id: "vision",
    number: "02",
    short: "SILICON / SIGHT",
    title: "Teaching a machine to notice the defect humans miss.",
    discipline: "COMPUTER VISION",
    statement:
      "A six-class PCB inspection workflow that moves from CNN classification to YOLOv8 detection and into a usable Flask interface.",
    result: "97% best accuracy",
    signal: "6 defect classes",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    color: "#ff5b3d",
    secondary: "#ffb13d",
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
  },
  {
    id: "retrieval",
    number: "03",
    short: "ARCHIVE / VOICE",
    title: "A dataset that answers back, then checks itself.",
    discipline: "RETRIEVAL + GENERATIVE AI",
    statement:
      "A Titanic data companion using retrieval-augmented generation and a dual-LLM validation pattern to make natural-language exploration more dependable.",
    result: "Dual-model validation",
    signal: "RAG pipeline",
    stack: ["LangChain", "Embeddings", "LLMs"],
    color: "#b98cff",
    secondary: "#5ce1ff",
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
  },
  {
    id: "system",
    number: "04",
    short: "PRESENCE / PROOF",
    title: "Attendance rebuilt as a living information system.",
    discipline: "DATA PRODUCT",
    statement:
      "Separate faculty and student workflows, tracked attendance state, and live analytics turn an administrative task into a complete product system.",
    result: "Role-aware workflow",
    signal: "Live analytics",
    stack: ["Django", "PostgreSQL", "Python"],
    color: "#52d7ff",
    secondary: "#2d73ff",
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
  },
];

const capabilityRail = [
  "PYTHON",
  "PYTORCH",
  "FORECASTING",
  "RAG",
  "LANGCHAIN",
  "FASTAPI",
  "DJANGO",
  "POSTGRESQL",
  "DOCKER",
  "LINUX",
  "SQL",
  "MODEL EVALUATION",
];

function SignalField({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(color);

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = Array.from({ length: 54 }, (_, index) => ({
      x: ((index * 73) % 997) / 997,
      y: ((index * 137) % 991) / 991,
      vx: ((index % 7) - 3) * 0.000035,
      vy: (((index * 3) % 7) - 3) * 0.000025,
      radius: index % 9 === 0 ? 1.8 : 0.8,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const move = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const activeColor = colorRef.current;

      particles.forEach((particle) => {
        if (!reduced) {
          particle.x = (particle.x + particle.vx + 1) % 1;
          particle.y = (particle.y + particle.vy + 1) % 1;
        }
        const x = particle.x * width;
        const y = particle.y * height;
        const pointerDistance = Math.hypot(x - pointer.x, y - pointer.y);

        context.beginPath();
        context.fillStyle = pointerDistance < 180 ? activeColor : "rgba(231, 235, 225, .35)";
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();

        particles.forEach((other) => {
          const ox = other.x * width;
          const oy = other.y * height;
          const distance = Math.hypot(x - ox, y - oy);
          if (distance < 105) {
            context.beginPath();
            context.strokeStyle = `rgba(231, 235, 225, ${0.055 * (1 - distance / 105)})`;
            context.moveTo(x, y);
            context.lineTo(ox, oy);
            context.stroke();
          }
        });
      });

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvasRef} className="signal-field" aria-hidden="true" />;
}

function Reactor({ project, onCycle }: { project: Project; onCycle: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const handlePointer = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.setProperty("--rx", `${-y * 22}deg`);
    ref.current.style.setProperty("--ry", `${x * 28}deg`);
  };

  const resetPointer = () => {
    ref.current?.style.setProperty("--rx", "-8deg");
    ref.current?.style.setProperty("--ry", "14deg");
  };

  return (
    <button
      ref={ref}
      type="button"
      className="reactor"
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      onClick={onCycle}
      aria-label="Cycle to next project"
      style={{ "--accent": project.color, "--secondary": project.secondary } as React.CSSProperties}
    >
      <span className="reactor-halo halo-one" />
      <span className="reactor-halo halo-two" />
      <span className="reactor-halo halo-three" />
      <span className="reactor-orbit orbit-one"><i /></span>
      <span className="reactor-orbit orbit-two"><i /></span>
      <span className="reactor-orbit orbit-three"><i /></span>
      <span className="polyhedron">
        <i className="face face-front" />
        <i className="face face-back" />
        <i className="face face-left" />
        <i className="face face-right" />
        <i className="face face-top" />
        <i className="face face-bottom" />
      </span>
      <span className="reactor-label">DRAG SIGNAL / CLICK TO SHIFT</span>
    </button>
  );
}

function ProfileOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="profile-overlay"
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      animate={{ clipPath: "inset(0% 0 0 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
    >
      <button type="button" className="overlay-close" onClick={onClose}>
        CLOSE <X size={16} />
      </button>

      <div className="profile-grid">
        <div className="profile-title">
          <p>FIELD NOTE / 001</p>
          <h2>THE HUMAN<br />IN THE LOOP.</h2>
        </div>

        <div className="profile-intro">
          <span className="profile-mark">SS</span>
          <p>
            I&apos;m Sameen, a machine learning engineer who likes the moment a model
            leaves the notebook and becomes something another person can actually use.
          </p>
        </div>

        <div className="profile-note note-one">
          <span>01 / CURRENT COORDINATE</span>
          <h3>Karlskrona, Sweden</h3>
          <p>
            Computer Science at Blekinge Institute of Technology, 2025—June 2026.
            Focused on AI, ML systems, and the engineering around them.
          </p>
        </div>

        <div className="profile-note note-two">
          <span>02 / FOUNDATION</span>
          <h3>JNTU, India</h3>
          <p>
            B.Tech in Computer Science, 2022—2025. The foundation for programming,
            software engineering, and systems thinking.
          </p>
        </div>

        <div className="profile-manifesto">
          <p>MY BIAS</p>
          <h3>Models change. Requirements move. Structure is what keeps the work alive.</h3>
        </div>

        <div className="profile-links">
          <a href="mailto:sameenshaik17@outlook.com">WRITE TO ME <ArrowUpRight size={18} /></a>
          <a href="/Resume%20-%20Sameen%20Shaik.pdf" download>
            RESUME.PDF <ArrowDownToLine size={18} />
          </a>
          <a href="https://courses.edx.org/certificates/80dfe50c55814fe5a3cb96ce31d5e2f5" target="_blank" rel="noopener noreferrer">
            SQL CERTIFICATE <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [intro, setIntro] = useState(true);
  const active = projects[activeIndex];

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowProfile(false);
      if (!showProfile && event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % projects.length);
      }
      if (!showProfile && event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showProfile]);

  return (
    <main
      className="experience"
      style={{ "--accent": active.color, "--secondary": active.secondary } as React.CSSProperties}
    >
      <SignalField color={active.color} />

      <AnimatePresence>
        {intro && (
          <motion.div
            className="boot-screen"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>SAMEEN SHAIK / FIELD INDEX</motion.p>
            <div className="boot-line"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1 }} /></div>
            <span>ASSEMBLING SIGNALS</span>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="masthead">
        <button className="wordmark" type="button" onClick={() => setShowProfile(true)}>
          SAMEEN<sup>®</sup>
        </button>
        <div className="masthead-coordinate">
          <span>KARLSKRONA / SE</span>
          <span className="live-dot">AVAILABLE FOR WORK</span>
        </div>
        <div className="masthead-links">
          <a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:sameenshaik17@outlook.com" aria-label="Email"><Mail size={17} /></a>
          <button type="button" onClick={() => setShowProfile(true)}>FIELD NOTES <MoveUpRight size={14} /></button>
        </div>
      </header>

      <div className="identity-stamp" aria-label="Sameen Shaik, machine learning engineer">
        <p>MACHINE LEARNING ENGINEER</p>
        <h1>SAMEEN<br />SHAIK</h1>
        <span>BUILDING AT THE BORDER OF MODELS × SOFTWARE × PEOPLE</span>
      </div>

      <nav className="specimen-index" aria-label="Selected project specimens">
        <p>SELECTED SPECIMENS</p>
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className={index === activeIndex ? "active" : ""}
            onClick={() => setActiveIndex(index)}
          >
            <span>{project.number}</span>
            <b>{project.short}</b>
          </button>
        ))}
      </nav>

      <div className="reactor-wrap">
        <Reactor
          project={active}
          onCycle={() => setActiveIndex((activeIndex + 1) % projects.length)}
        />
        <span className="reactor-coordinate coordinate-a">X 56.1429° N</span>
        <span className="reactor-coordinate coordinate-b">Y 15.5865° E</span>
      </div>

      <section className="project-readout" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
            transition={{ duration: 0.38 }}
          >
            <div className="readout-meta">
              <span>SPECIMEN {active.number} / 04</span>
              <span>{active.discipline}</span>
            </div>
            <h2>{active.title}</h2>
            <p>{active.statement}</p>
            <div className="readout-data">
              <div><span>MEASURED SIGNAL</span><strong>{active.result}</strong></div>
              <div><span>SCALE</span><strong>{active.signal}</strong></div>
            </div>
            <div className="readout-footer">
              <div>{active.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <a href={active.href} target="_blank" rel="noopener noreferrer">
                INSPECT BUILD <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <div className="pagination">
        <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + projects.length) % projects.length)}>←</button>
        <span>{String(activeIndex + 1).padStart(2, "0")} / 04</span>
        <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % projects.length)}>→</button>
      </div>

      <div className="capability-rail" aria-label="Technical capabilities">
        <div>
          {[...capabilityRail, ...capabilityRail].map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <AnimatePresence>{showProfile && <ProfileOverlay onClose={() => setShowProfile(false)} />}</AnimatePresence>
    </main>
  );
}
