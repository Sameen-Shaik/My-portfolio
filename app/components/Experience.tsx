"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Map,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Quest = {
  id: string;
  name: string;
  zone: string;
  coordinates: [number, number];
  title: string;
  subtitle: string;
  story: string;
  metric: string;
  stack: string[];
  href?: string;
  color: string;
};

const quests: Quest[] = [
  {
    id: "origin",
    name: "The Observatory",
    zone: "ORIGIN POINT",
    coordinates: [11, 53],
    title: "Meet the Builder",
    subtitle: "Sameen Shaik · Machine Learning Engineer",
    story:
      "I build at the point where models become useful software. I am currently studying Computer Science at Blekinge Institute of Technology in Sweden after completing my B.Tech foundation at JNTU in India.",
    metric: "KARLSKRONA, SWEDEN",
    stack: ["Applied AI", "ML Systems", "Data Products"],
    color: "#f4c85b",
  },
  {
    id: "mobility",
    name: "Mobility Gardens",
    zone: "QUEST 01 / FORECASTING",
    coordinates: [28, 49],
    title: "Predict the Empty Station",
    subtitle: "Dublin Bikes Forecasting",
    story:
      "A temporal forecasting system shaped from more than 163,000 bike journeys, engineered features, and XGBoost experiments focused on real availability behavior.",
    metric: "MAE 4.81 / R² 0.61",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
    color: "#80d668",
  },
  {
    id: "foundry",
    name: "Vision Foundry",
    zone: "QUEST 02 / COMPUTER VISION",
    coordinates: [43, 50],
    title: "Find Six Hidden Defects",
    subtitle: "PCB Inspection System",
    story:
      "CNN classification and YOLOv8 detection combined with a Flask interface to move a model experiment toward a usable visual inspection workflow.",
    metric: "97% BEST ACCURACY",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
    color: "#f06445",
  },
  {
    id: "archive",
    name: "Whispering Archive",
    zone: "QUEST 03 / RETRIEVAL",
    coordinates: [58, 47],
    title: "Make the Archive Speak",
    subtitle: "RAG-Powered Titanic Companion",
    story:
      "A retrieval-augmented data companion using a dual-LLM validation pattern to make natural-language exploration more dependable.",
    metric: "DUAL-MODEL VALIDATION",
    stack: ["LangChain", "RAG", "Embeddings"],
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
    color: "#9d7af2",
  },
  {
    id: "campus",
    name: "Data Citadel",
    zone: "QUEST 04 / DATA PRODUCT",
    coordinates: [73, 44],
    title: "Build the Presence System",
    subtitle: "Attendance Management Platform",
    story:
      "Separate student and faculty workflows, tracked state, and live analytics transform a routine process into a complete operational product.",
    metric: "LIVE / ROLE-AWARE",
    stack: ["Django", "PostgreSQL", "Python"],
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
    color: "#44cae9",
  },
  {
    id: "beacon",
    name: "Signal Spire",
    zone: "FINAL NODE / CONTACT",
    coordinates: [89, 34],
    title: "Open a New Quest",
    subtitle: "The communication channel is live",
    story:
      "I am looking for applied AI, machine learning engineering, and data-heavy software work where experiments need to become dependable products.",
    metric: "AVAILABLE FOR A GOOD PROBLEM",
    stack: ["Karlskrona", "Sweden", "Open to work"],
    color: "#ec78b2",
  },
];

const shards = [
  { x: 18, y: 57, label: "PYTHON" },
  { x: 34, y: 55, label: "XGBOOST" },
  { x: 39, y: 42, label: "PYTORCH" },
  { x: 50, y: 55, label: "FASTAPI" },
  { x: 63, y: 54, label: "RAG" },
  { x: 68, y: 39, label: "SQL" },
  { x: 80, y: 47, label: "DOCKER" },
  { x: 84, y: 31, label: "DJANGO" },
];

type GameWorldProps = {
  started: boolean;
  travelTarget: number | null;
  onArrive: () => void;
  onNearQuest: (index: number | null) => void;
  onOpenQuest: (index: number) => void;
  onCollect: (index: number) => void;
  collected: Set<number>;
};

function GameWorld({ started, travelTarget, onArrive, onNearQuest, onOpenQuest, onCollect, collected }: GameWorldProps) {
  const planeRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 11, y: 58 });
  const pressed = useRef(new Set<string>());
  const target = useRef<number | null>(travelTarget);
  const callbacks = useRef({ onArrive, onNearQuest, onOpenQuest, onCollect });
  const nearestRef = useRef<number | null>(0);
  const collectedRef = useRef(collected);

  useEffect(() => { target.current = travelTarget; }, [travelTarget]);
  useEffect(() => { callbacks.current = { onArrive, onNearQuest, onOpenQuest, onCollect }; }, [onArrive, onNearQuest, onOpenQuest, onCollect]);
  useEffect(() => { collectedRef.current = collected; }, [collected]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d"].includes(key)) {
        event.preventDefault();
        pressed.current.add(key);
        target.current = null;
      }
      if ((key === "e" || key === "enter") && nearestRef.current !== null) callbacks.current.onOpenQuest(nearestRef.current);
    };
    const up = (event: KeyboardEvent) => pressed.current.delete(event.key.toLowerCase());
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    let previous = performance.now();

    const update = (time: number) => {
      const dt = Math.min((time - previous) / 1000, .04);
      previous = time;
      const player = position.current;
      let dx = 0;
      let dy = 0;
      if (pressed.current.has("arrowleft") || pressed.current.has("a")) dx -= 1;
      if (pressed.current.has("arrowright") || pressed.current.has("d")) dx += 1;
      if (pressed.current.has("arrowup") || pressed.current.has("w")) dy -= 1;
      if (pressed.current.has("arrowdown") || pressed.current.has("s")) dy += 1;

      if (target.current !== null) {
        const destination = quests[target.current].coordinates;
        const distanceX = destination[0] - player.x;
        const distanceY = destination[1] + 5 - player.y;
        const distance = Math.hypot(distanceX, distanceY);
        if (distance > .7) { dx = distanceX / distance; dy = distanceY / distance; }
        else { player.x = destination[0]; player.y = destination[1] + 5; target.current = null; callbacks.current.onArrive(); }
      }

      const moving = dx !== 0 || dy !== 0;
      if (moving) {
        const length = Math.hypot(dx, dy) || 1;
        player.x += (dx / length) * 11.5 * dt;
        player.y += (dy / length) * 11.5 * dt;
      }
      player.x = Math.max(4, Math.min(96, player.x));
      player.y = Math.max(24, Math.min(66, player.y));

      if (playerRef.current) {
        playerRef.current.style.left = `${player.x}%`;
        playerRef.current.style.top = `${player.y}%`;
        playerRef.current.dataset.moving = moving ? "true" : "false";
        if (dx !== 0) playerRef.current.dataset.facing = dx < 0 ? "left" : "right";
      }

      if (planeRef.current) {
        const planeWidth = planeRef.current.offsetWidth;
        const planeHeight = planeRef.current.offsetHeight;
        const cameraX = Math.max(window.innerWidth - planeWidth, Math.min(0, window.innerWidth / 2 - planeWidth * player.x / 100));
        const cameraY = Math.max(window.innerHeight - planeHeight, Math.min(0, window.innerHeight / 2 - planeHeight * player.y / 100));
        planeRef.current.style.transform = `translate3d(${cameraX}px, ${cameraY}px, 0)`;
      }

      let nearest: number | null = null;
      let nearestDistance = 7.4;
      quests.forEach((quest, index) => {
        const distance = Math.hypot(quest.coordinates[0] - player.x, quest.coordinates[1] + 5 - player.y);
        if (distance < nearestDistance) { nearestDistance = distance; nearest = index; }
      });
      if (nearest !== nearestRef.current) { nearestRef.current = nearest; callbacks.current.onNearQuest(nearest); }

      shards.forEach((shard, index) => {
        if (!collectedRef.current.has(index) && Math.hypot(shard.x - player.x, shard.y - player.y) < 2.4) callbacks.current.onCollect(index);
      });
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [started]);

  const setDirection = (key: string, active: boolean) => {
    if (active) { pressed.current.add(key); target.current = null; }
    else pressed.current.delete(key);
  };

  return (
    <div className="game-viewport">
      <div className="world-plane" ref={planeRef}>
        <div className="world-atmosphere" />
        {quests.map((quest, index) => (
          <button
            key={quest.id}
            className={`quest-node quest-${quest.id}`}
            style={{ left: `${quest.coordinates[0]}%`, top: `${quest.coordinates[1]}%`, "--quest": quest.color } as React.CSSProperties}
            type="button"
            onClick={() => onOpenQuest(index)}
          >
            <i><span>{index === 0 ? "⌂" : index === 5 ? "✦" : `0${index}`}</span></i>
            <b>{quest.name}</b><small>{quest.zone}</small>
          </button>
        ))}
        {shards.map((shard, index) => !collected.has(index) && (
          <button key={shard.label} className="skill-shard" style={{ left: `${shard.x}%`, top: `${shard.y}%` }} type="button" onClick={() => onCollect(index)} aria-label={`Collect ${shard.label}`}>
            <i /><span>{shard.label}</span>
          </button>
        ))}
        <div className="player" ref={playerRef} data-facing="right" data-moving="false">
          <div className="drone"><i /><b /></div>
          <div className="player-shadow" />
          <div className="player-body"><i className="player-face"><b /><b /></i><span className="player-pack" /><span className="player-arm arm-left" /><span className="player-arm arm-right" /><span className="player-leg leg-left" /><span className="player-leg leg-right" /></div>
          <span className="player-name">SAMEEN</span>
        </div>
      </div>
      <div className="mobile-dpad" aria-label="Movement controls">
        <button onPointerDown={() => setDirection("arrowup", true)} onPointerUp={() => setDirection("arrowup", false)} onPointerLeave={() => setDirection("arrowup", false)}><ArrowUp /></button>
        <button onPointerDown={() => setDirection("arrowleft", true)} onPointerUp={() => setDirection("arrowleft", false)} onPointerLeave={() => setDirection("arrowleft", false)}><ChevronLeft /></button>
        <button onPointerDown={() => setDirection("arrowdown", true)} onPointerUp={() => setDirection("arrowdown", false)} onPointerLeave={() => setDirection("arrowdown", false)}><ArrowUp className="down-arrow" /></button>
        <button onPointerDown={() => setDirection("arrowright", true)} onPointerUp={() => setDirection("arrowright", false)} onPointerLeave={() => setDirection("arrowright", false)}><ChevronRight /></button>
      </div>
    </div>
  );
}

function QuestWindow({ quest, index, onClose }: { quest: Quest; index: number; onClose: () => void }) {
  const contact = quest.id === "beacon";
  return (
    <motion.aside className="quest-window" style={{ "--quest": quest.color } as React.CSSProperties} initial={{ opacity: 0, scale: .82, y: 60 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .9, y: 40 }} transition={{ type: "spring", damping: 24, stiffness: 260 }}>
      <div className="quest-window-bar"><span>DISCOVERY LOG / {String(index).padStart(2, "0")}</span><button type="button" onClick={onClose}><X /></button></div>
      <div className="quest-emblem"><i>{index === 0 ? "SS" : index === 5 ? "@" : `0${index}`}</i><span>QUEST<br />DISCOVERED</span></div>
      <div className="quest-content"><p>{quest.zone}</p><h2>{quest.title}</h2><h3>{quest.subtitle}</h3><blockquote>{quest.story}</blockquote><div className="quest-reward"><span>RECORDED RESULT</span><strong>{quest.metric}</strong></div><div className="quest-stack">{quest.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {quest.href && <a className="quest-action" href={quest.href} target="_blank" rel="noopener noreferrer">INSPECT SOURCE <ArrowUpRight /></a>}
        {index === 0 && <a className="quest-action" href="/Resume%20-%20Sameen%20Shaik.pdf" download>DOWNLOAD PLAYER CARD <ArrowDownToLine /></a>}
        {contact && <div className="contact-actions"><a href="mailto:sameenshaik17@outlook.com"><Mail /> EMAIL</a><a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer"><Github /> GITHUB</a><a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer"><Linkedin /> LINKEDIN</a></div>}
      </div>
    </motion.aside>
  );
}

export default function Experience() {
  const [started, setStarted] = useState(false);
  const [nearQuest, setNearQuest] = useState<number | null>(0);
  const [openQuest, setOpenQuest] = useState<number | null>(null);
  const [travelTarget, setTravelTarget] = useState<number | null>(null);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [collected, setCollected] = useState<Set<number>>(new Set());
  const [mapOpen, setMapOpen] = useState(false);

  const inspect = (index: number) => { setOpenQuest(index); setVisited((current) => new Set(current).add(index)); };
  const collect = (index: number) => setCollected((current) => current.has(index) ? current : new Set(current).add(index));
  const travel = (index: number) => { setStarted(true); setOpenQuest(null); setTravelTarget(index); setMapOpen(false); };

  return (
    <main className="adventure">
      <GameWorld started={started} travelTarget={travelTarget} onArrive={() => setTravelTarget(null)} onNearQuest={setNearQuest} onOpenQuest={inspect} onCollect={collect} collected={collected} />
      <header className="game-hud"><div className="player-card"><i>SS</i><span><b>SAMEEN</b><small>ML ENGINEER · LVL 26</small></span><em><u /></em></div><div className="quest-status"><span>WORLD PROGRESS</span><div>{quests.slice(1,5).map((quest, index) => <i key={quest.id} className={visited.has(index + 1) ? "complete" : ""} />)}</div><b>{visited.size}/6 NODES</b></div><div className="shard-count"><i>◆</i><span><b>{collected.size}/{shards.length}</b><small>SKILL SHARDS</small></span></div></header>
      <AnimatePresence>{!started && <motion.section className="game-intro" exit={{ opacity: 0, scale: 1.15, filter: "blur(18px)" }} transition={{ duration: .75 }}><div className="intro-logo"><i>SS</i><span>THE BUILD<br />ISLANDS</span></div><p>AN INTERACTIVE PORTFOLIO ADVENTURE</p><h1>ENTER THE<br /><b>WORLD.</b></h1><blockquote>Explore six zones. Discover four builds. Collect the tools that made them possible.</blockquote><button type="button" onClick={() => setStarted(true)}>START ADVENTURE <ArrowUpRight /></button><small>MOVE WITH WASD / ARROWS · INTERACT WITH E · OR CLICK ANY QUEST NODE</small></motion.section>}</AnimatePresence>
      {started && nearQuest !== null && openQuest === null && <button className="interact-prompt" type="button" onClick={() => inspect(nearQuest)}><i>E</i><span>EXPLORE</span><b>{quests[nearQuest].name}</b></button>}
      <AnimatePresence>{openQuest !== null && <QuestWindow quest={quests[openQuest]} index={openQuest} onClose={() => setOpenQuest(null)} />}</AnimatePresence>
      <button className="map-toggle" type="button" onClick={() => setMapOpen(!mapOpen)}><Map /> WORLD MAP</button>
      <AnimatePresence>{mapOpen && <motion.nav className="world-map" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><div className="map-title"><span>FAST TRAVEL</span><button type="button" onClick={() => setMapOpen(false)}><X /></button></div>{quests.map((quest, index) => <button type="button" key={quest.id} onClick={() => travel(index)} className={visited.has(index) ? "visited" : ""}><i style={{ background: quest.color }}>{String(index).padStart(2, "0")}</i><span><b>{quest.name}</b><small>{quest.zone}</small></span><em>{visited.has(index) ? "DISCOVERED" : "TRAVEL"}</em></button>)}</motion.nav>}</AnimatePresence>
      <div className="control-hint"><span>MOVE <b>WASD</b></span><span>INTERACT <b>E</b></span><span>CLICK NODES TO INSPECT</span></div>
    </main>
  );
}
