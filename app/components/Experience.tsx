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

type Stop = {
  x: number;
  key: string;
  short: string;
  title: string;
  type: string;
  story: string;
  metric: string;
  stack: string[];
  href?: string;
  color: string;
};

const WORLD_WIDTH = 7000;
const stops: Stop[] = [
  {
    x: 520,
    key: "ORIGIN",
    short: "ME",
    title: "Sameen Shaik",
    type: "Machine Learning Engineer · Karlskrona, Sweden",
    story:
      "I build at the point where a model leaves the notebook and becomes software another person can actually use. This journey contains four of those experiments.",
    metric: "BTH 2025—2026 / JNTU 2022—2025",
    stack: ["Applied AI", "ML Systems", "Data Products"],
    color: "#ffcf4a",
  },
  {
    x: 1640,
    key: "DUBLIN",
    short: "BIKES",
    title: "Predicting the Empty Station",
    type: "Forecasting system",
    story:
      "A temporal model built from more than 163,000 bike journeys, engineered features, and XGBoost experiments focused on real availability behavior.",
    metric: "MAE 4.81 / R² 0.61",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
    color: "#b9ec4b",
  },
  {
    x: 2780,
    key: "VISION",
    short: "PCB",
    title: "Finding Six Invisible Defects",
    type: "Computer vision system",
    story:
      "CNN classification and YOLOv8 detection combined with a Flask interface to turn a model experiment into a usable inspection workflow.",
    metric: "97% BEST ACCURACY",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
    color: "#ff674d",
  },
  {
    x: 3980,
    key: "ARCHIVE",
    short: "RAG",
    title: "Making a Dataset Answer Back",
    type: "Retrieval + generative AI",
    story:
      "A Titanic data companion that retrieves context and uses dual-model validation to make natural-language exploration more dependable.",
    metric: "DUAL-LLM VALIDATION",
    stack: ["LangChain", "RAG", "Embeddings"],
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
    color: "#a98bff",
  },
  {
    x: 5200,
    key: "PRESENCE",
    short: "AMS",
    title: "Turning Attendance Into a Product",
    type: "Role-aware data system",
    story:
      "Separate student and faculty workflows, tracked state, and live analytics transform a routine process into a complete operational product.",
    metric: "LIVE / ROLE-BASED",
    stack: ["Django", "PostgreSQL", "Python"],
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
    color: "#4dd8ff",
  },
  {
    x: 6460,
    key: "SIGNAL",
    short: "HELLO",
    title: "The Line Is Open",
    type: "Next destination unknown",
    story:
      "I am looking for applied AI, machine learning engineering, and data-heavy software work where experiments need to become dependable products.",
    metric: "AVAILABLE FOR A GOOD PROBLEM",
    stack: ["Karlskrona", "Sweden", "Open to work"],
    color: "#ff7fb4",
  },
];

type WorldProps = {
  started: boolean;
  travelTarget: number | null;
  onArrive: (index: number) => void;
  onNear: (index: number) => void;
  onOpen: (index: number) => void;
};

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function CanvasWorld({ started, travelTarget, onArrive, onNear, onOpen }: WorldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerX = useRef(520);
  const cameraX = useRef(0);
  const keys = useRef(new Set<string>());
  const jump = useRef(0);
  const facing = useRef(1);
  const lastNear = useRef(0);
  const targetRef = useRef<number | null>(travelTarget);

  useEffect(() => { targetRef.current = travelTarget; }, [travelTarget]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      keys.current.add(event.key.toLowerCase());
      if (["arrowleft", "arrowright", " ", "a", "d"].includes(event.key.toLowerCase())) event.preventDefault();
      if ((event.key === " " || event.key.toLowerCase() === "w") && jump.current === 0) jump.current = .001;
      if (event.key.toLowerCase() === "e") onOpen(lastNear.current);
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase());
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [onOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: 95 }, (_, i) => ({
      x: (i * 811) % WORLD_WIDTH,
      y: 35 + ((i * 137) % 390),
      r: i % 9 === 0 ? 2 : 1,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const sx = (worldX: number, parallax = 1) => worldX - cameraX.current * parallax;

    const drawMountainLayer = (base: number, color: string, speed: number, heightScale: number) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = -300; x < width + 500; x += 260) {
        const world = x + cameraX.current * speed;
        const peak = base - (90 + ((Math.abs(Math.floor(world / 260)) * 47) % 130)) * heightScale;
        ctx.lineTo(x, base);
        ctx.lineTo(x + 130, peak);
        ctx.lineTo(x + 260, base);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
    };

    const drawLandmark = (stop: Stop, index: number, time: number, ground: number) => {
      const x = sx(stop.x);
      if (x < -450 || x > width + 450) return;
      ctx.save();
      ctx.translate(x, ground);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#111521";
      ctx.fillStyle = stop.color;

      if (index === 0) {
        ctx.fillRect(-120, -165, 240, 165); ctx.strokeRect(-120, -165, 240, 165);
        ctx.beginPath(); ctx.arc(0, -165, 82, Math.PI, 0); ctx.fill(); ctx.stroke();
        ctx.save(); ctx.translate(0, -193); ctx.rotate(time * .00025); ctx.fillStyle = "#111521"; ctx.fillRect(-5, -88, 10, 176); ctx.fillRect(-88, -5, 176, 10); ctx.restore();
        ctx.fillStyle = "#f5f0df"; ctx.font = "900 46px Arial"; ctx.textAlign = "center"; ctx.fillText("SS", 0, -62);
      } else if (index === 1) {
        ctx.fillRect(-145, -75, 290, 75); ctx.strokeRect(-145, -75, 290, 75);
        for (let i = 0; i < 5; i++) { const poleX = -120 + i * 60; ctx.fillStyle = "#111521"; ctx.fillRect(poleX, -205 + (i % 2) * 35, 5, 130); ctx.beginPath(); ctx.arc(poleX + 2, -220 + (i % 2) * 35, 18 + i * 3, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? "#f5f0df" : stop.color; ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = "#111521"; ctx.font = "900 25px Arial"; ctx.textAlign = "center"; ctx.fillText("163K JOURNEYS", 0, -26);
      } else if (index === 2) {
        ctx.save(); ctx.transform(1, -.12, 0, 1, 0, 0); ctx.fillRect(-145, -225, 290, 225); ctx.strokeRect(-145, -225, 290, 225);
        ctx.strokeStyle = "rgba(17,21,33,.5)"; ctx.lineWidth = 2;
        for (let gx = -110; gx <= 110; gx += 55) { ctx.beginPath(); ctx.moveTo(gx, -210); ctx.lineTo(gx, -12); ctx.stroke(); }
        for (let gy = -190; gy <= -20; gy += 43) { ctx.beginPath(); ctx.moveTo(-135, gy); ctx.lineTo(135, gy); ctx.stroke(); }
        for (let i = 0; i < 5; i++) { ctx.fillStyle = "#111521"; ctx.fillRect(-105 + (i * 47) % 190, -185 + (i % 3) * 58, 36, 27); }
        ctx.restore();
        const scanY = -220 + ((time * .08) % 205); ctx.fillStyle = "white"; ctx.shadowColor = "white"; ctx.shadowBlur = 16; ctx.fillRect(-145, scanY, 290, 4); ctx.shadowBlur = 0;
      } else if (index === 3) {
        for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, -120, 115 + i * 45, 48 + i * 18, time * .0002 * (i % 2 ? -1 : 1), 0, Math.PI * 2); ctx.stroke(); }
        ctx.beginPath(); ctx.arc(0, -120, 72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#111521"; ctx.font = "900 30px Arial"; ctx.textAlign = "center"; ctx.fillText("RAG", 0, -110);
        [0, 1, 2].forEach((i) => { const angle = time * .001 * (i % 2 ? -1 : 1) + i * 2; ctx.beginPath(); ctx.arc(Math.cos(angle) * (130 + i * 22), -120 + Math.sin(angle) * (55 + i * 8), 10, 0, Math.PI * 2); ctx.fillStyle = i === 1 ? "#ffcf4a" : "#f5f0df"; ctx.fill(); ctx.stroke(); });
      } else if (index === 4) {
        for (let i = -1; i <= 1; i++) { ctx.fillStyle = i === 0 ? stop.color : "#f5f0df"; ctx.fillRect(i * 95 - 40, -210, 80, 210); ctx.strokeRect(i * 95 - 40, -210, 80, 210); const arm = Math.sin(time * .002 + i) * .35; ctx.save(); ctx.translate(i * 95, -105); ctx.rotate(arm); ctx.fillStyle = "#111521"; ctx.fillRect(-58, -5, 116, 10); ctx.restore(); }
        ctx.fillStyle = "#111521"; ctx.font = "900 20px Arial"; ctx.textAlign = "center"; ctx.fillText("84% PRESENT", 0, -245);
      } else {
        ctx.fillStyle = "#111521"; ctx.fillRect(-14, -300, 28, 300); ctx.beginPath(); ctx.arc(0, -300, 42, 0, Math.PI * 2); ctx.fillStyle = stop.color; ctx.fill(); ctx.stroke();
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, -300, 75 + i * 38 + Math.sin(time * .002) * 8, Math.PI * 1.15, Math.PI * 1.85); ctx.strokeStyle = `rgba(17,21,33,${.85 - i * .17})`; ctx.stroke(); }
        ctx.fillStyle = "#f5f0df"; ctx.fillRect(-125, -75, 250, 75); ctx.strokeStyle = "#111521"; ctx.strokeRect(-125, -75, 250, 75); ctx.fillStyle = "#111521"; ctx.font = "900 20px Arial"; ctx.textAlign = "center"; ctx.fillText("TRANSMIT", 0, -29);
      }

      ctx.fillStyle = "#111521"; roundedRect(ctx, -69, 18, 138, 30, 15); ctx.fill();
      ctx.fillStyle = "#f5f0df"; ctx.font = "800 10px monospace"; ctx.textAlign = "center"; ctx.fillText(`${String(index).padStart(2, "0")} / ${stop.key}`, 0, 38);
      ctx.restore();
    };

    const drawPlayer = (time: number, ground: number, moving: boolean) => {
      const x = playerX.current - cameraX.current;
      const jumpY = jump.current > 0 ? Math.sin(jump.current * Math.PI) * 105 : 0;
      const bob = moving ? Math.sin(time * .015) * 4 : Math.sin(time * .003) * 2;
      ctx.save(); ctx.translate(x, ground - jumpY + bob); ctx.scale(facing.current, 1);
      ctx.fillStyle = "#f5f0df"; ctx.strokeStyle = "#111521"; ctx.lineWidth = 4;
      roundedRect(ctx, -24, -83, 48, 54, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffcf4a"; roundedRect(ctx, -18, -77, 36, 22, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#111521"; ctx.beginPath(); ctx.arc(-7, -66, 3, 0, Math.PI * 2); ctx.arc(7, -66, 3, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 6; ctx.beginPath(); const stride = moving ? Math.sin(time * .015) * 11 : 0; ctx.moveTo(-10, -30); ctx.lineTo(-12 + stride, -2); ctx.moveTo(10, -30); ctx.lineTo(12 - stride, -2); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-23, -60); ctx.lineTo(-39, -43 - stride * .4); ctx.moveTo(23, -60); ctx.lineTo(39, -43 + stride * .4); ctx.stroke();
      ctx.fillStyle = "#ff674d"; ctx.beginPath(); ctx.moveTo(-22, -78); ctx.lineTo(-50, -66); ctx.lineTo(-24, -57); ctx.fill();
      ctx.restore();
    };

    const render = (time: number) => {
      const dt = Math.min((time - previous) / 1000, .04); previous = time;
      let moving = false;
      if (started) {
        const left = keys.current.has("arrowleft") || keys.current.has("a");
        const right = keys.current.has("arrowright") || keys.current.has("d");
        if (left || right) { const direction = right ? 1 : -1; playerX.current += direction * 430 * dt; facing.current = direction; targetRef.current = null; moving = true; }
        if (targetRef.current !== null) { const target = stops[targetRef.current].x; const distance = target - playerX.current; if (Math.abs(distance) > 8) { const direction = Math.sign(distance); playerX.current += direction * Math.min(760 * dt, Math.abs(distance)); facing.current = direction; moving = true; } else { playerX.current = target; onArrive(targetRef.current); targetRef.current = null; } }
      }
      playerX.current = Math.max(160, Math.min(WORLD_WIDTH - 130, playerX.current));
      if (jump.current > 0) { jump.current += dt * 1.65; if (jump.current >= 1) jump.current = 0; }
      const desiredCamera = Math.max(0, Math.min(WORLD_WIDTH - width, playerX.current - width * .38));
      cameraX.current += (desiredCamera - cameraX.current) * (reduced ? 1 : .075);
      let nearest = 0; let distance = Infinity;
      stops.forEach((stop, index) => { const currentDistance = Math.abs(stop.x - playerX.current); if (currentDistance < distance) { distance = currentDistance; nearest = index; } });
      if (nearest !== lastNear.current) { lastNear.current = nearest; onNear(nearest); }

      const gradient = ctx.createLinearGradient(0, 0, 0, height); gradient.addColorStop(0, "#4663a8"); gradient.addColorStop(.55, "#9cc9d8"); gradient.addColorStop(1, "#f0d6a7"); ctx.fillStyle = gradient; ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#ffd55c"; ctx.beginPath(); ctx.arc(width * .77 - cameraX.current * .025, height * .19, 68, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.8)"; stars.forEach((star) => { const x = sx(star.x, .12); if (x > -4 && x < width + 4) { ctx.beginPath(); ctx.arc(x, star.y, star.r, 0, Math.PI * 2); ctx.fill(); } });
      drawMountainLayer(height * .65, "#6178a1", .18, .85); drawMountainLayer(height * .71, "#516883", .32, 1); drawMountainLayer(height * .77, "#394e62", .52, .78);
      const ground = height * .79; ctx.fillStyle = "#243843"; ctx.fillRect(0, ground, width, height - ground); ctx.strokeStyle = "rgba(245,240,223,.18)"; ctx.lineWidth = 2; for (let x = -(cameraX.current % 90); x < width; x += 90) { ctx.beginPath(); ctx.moveTo(x, ground); ctx.lineTo(x - 120, height); ctx.stroke(); } for (let y = ground + 30; y < height; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }
      stops.forEach((stop, index) => drawLandmark(stop, index, time, ground));
      drawPlayer(time, ground, moving);
      frame = requestAnimationFrame(render);
    };

    const click = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect(); const worldX = event.clientX - rect.left + cameraX.current;
      const index = stops.findIndex((stop) => Math.abs(stop.x - worldX) < 180);
      if (index >= 0) onOpen(index);
    };

    resize(); frame = requestAnimationFrame(render); window.addEventListener("resize", resize); canvas.addEventListener("click", click);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); canvas.removeEventListener("click", click); };
  }, [started, onArrive, onNear, onOpen]);

  return <canvas ref={canvasRef} className="world-canvas" aria-label="Interactive portfolio journey" />;
}

function Dossier({ stop, index, onClose }: { stop: Stop; index: number; onClose: () => void }) {
  const isContact = index === stops.length - 1;
  return (
    <motion.aside className="dossier" style={{ "--stop": stop.color } as React.CSSProperties} initial={{ opacity: 0, y: 80, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 60, rotate: -2 }} transition={{ type: "spring", damping: 25, stiffness: 240 }}>
      <button className="dossier-close" type="button" onClick={onClose}><X size={17} /></button>
      <div className="dossier-number">{String(index).padStart(2, "0")}</div>
      <div className="dossier-copy">
        <p>{stop.key} / {stop.type}</p><h2>{stop.title}</h2><blockquote>{stop.story}</blockquote>
        <div className="dossier-metric"><span>RECORDED SIGNAL</span><strong>{stop.metric}</strong></div>
        <div className="dossier-stack">{stop.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {stop.href && <a className="dossier-action" href={stop.href} target="_blank" rel="noopener noreferrer">OPEN REPOSITORY <ArrowUpRight size={17} /></a>}
        {index === 0 && <a className="dossier-action" href="/Resume%20-%20Sameen%20Shaik.pdf" download>TAKE RESUME <ArrowDownToLine size={17} /></a>}
        {isContact && <div className="signal-links"><a href="mailto:sameenshaik17@outlook.com"><Mail /> EMAIL</a><a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer"><Github /> GITHUB</a><a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer"><Linkedin /> LINKEDIN</a></div>}
      </div>
    </motion.aside>
  );
}

export default function Experience() {
  const [started, setStarted] = useState(false);
  const [near, setNear] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [travelTarget, setTravelTarget] = useState<number | null>(null);

  const openStop = (index: number) => { setSelected(index); setNear(index); };
  const travel = (index: number) => { setStarted(true); setSelected(null); setTravelTarget(index); };

  return (
    <main className="journey">
      <CanvasWorld started={started} travelTarget={travelTarget} onArrive={(index) => { setTravelTarget(null); setNear(index); }} onNear={setNear} onOpen={openStop} />
      <header className="journey-header"><button type="button" onClick={() => travel(0)}><i>SS</i><span>SAMEEN&apos;S<br />BUILD QUEST</span></button><p>ML ENGINEER / SYSTEMS BUILDER<br />KARLSKRONA, SWEDEN</p><div><b>{String(near).padStart(2, "0")}</b><span>{stops[near].key}</span></div></header>
      <AnimatePresence>{!started && <motion.section className="start-screen" exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: .7, ease: [0.76,0,.24,1] }}><div className="start-mark">SS</div><p>AN INTERACTIVE PORTFOLIO JOURNEY</p><h1>BUILD<br />QUEST</h1><blockquote>Walk through four machine learning systems and the thinking behind them.</blockquote><button type="button" onClick={() => setStarted(true)}>BEGIN JOURNEY <ArrowRight /></button><small>ARROW KEYS / A D TO MOVE · SPACE TO JUMP · E TO OPEN</small></motion.section>}</AnimatePresence>
      {started && selected === null && <button className="open-prompt" type="button" onClick={() => openStop(near)}><span>PRESS E</span> INSPECT {stops[near].key}</button>}
      <AnimatePresence>{selected !== null && <Dossier stop={stops[selected]} index={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
      <nav className="route-nav" aria-label="Fast travel"><button type="button" onClick={() => travel(Math.max(0, near - 1))}><ArrowLeft /></button><div>{stops.map((stop, index) => <button key={stop.key} type="button" className={near === index ? "active" : ""} onClick={() => travel(index)}><i>{String(index).padStart(2, "0")}</i><span>{stop.short}</span></button>)}</div><button type="button" onClick={() => travel(Math.min(stops.length - 1, near + 1))}><ArrowRight /></button></nav>
      <div className="journey-help">WALK <b>← →</b><span>JUMP <b>SPACE</b></span></div>
    </main>
  );
}
