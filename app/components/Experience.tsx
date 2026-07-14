"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Map, X } from "lucide-react";
import { useEffect, useState } from "react";
import GameWorld3D, { gameControls, skillNodes, worldNodes } from "./GameWorld3D";

type Quest = {
  zone: string;
  title: string;
  subtitle: string;
  story: string;
  metric: string;
  stack: string[];
  href?: string;
};

const quests: Quest[] = [
  {
    zone: "ORIGIN POINT / PLAYER PROFILE",
    title: "Meet the Builder",
    subtitle: "Sameen Shaik · Machine Learning Engineer",
    story: "I build at the point where models become useful software. I am currently studying Computer Science at Blekinge Institute of Technology in Sweden after completing my B.Tech foundation at JNTU in India.",
    metric: "KARLSKRONA, SWEDEN",
    stack: ["Applied AI", "ML Systems", "Data Products"],
  },
  {
    zone: "QUEST 01 / FORECASTING",
    title: "Predict the Empty Station",
    subtitle: "Dublin Bikes Forecasting",
    story: "A temporal forecasting system shaped from more than 163,000 bike journeys, engineered features, and XGBoost experiments focused on real availability behavior.",
    metric: "MAE 4.81 / R² 0.61",
    stack: ["XGBoost", "Pandas", "Scikit-learn"],
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
  },
  {
    zone: "QUEST 02 / COMPUTER VISION",
    title: "Find Six Hidden Defects",
    subtitle: "PCB Inspection System",
    story: "CNN classification and YOLOv8 detection combined with a Flask interface to move a model experiment toward a usable visual inspection workflow.",
    metric: "97% BEST ACCURACY",
    stack: ["PyTorch", "YOLOv8", "Flask"],
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
  },
  {
    zone: "QUEST 03 / RETRIEVAL",
    title: "Make the Archive Speak",
    subtitle: "RAG-Powered Titanic Companion",
    story: "A retrieval-augmented data companion using a dual-LLM validation pattern to make natural-language exploration more dependable.",
    metric: "DUAL-MODEL VALIDATION",
    stack: ["LangChain", "RAG", "Embeddings"],
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
  },
  {
    zone: "QUEST 04 / DATA PRODUCT",
    title: "Build the Presence System",
    subtitle: "Attendance Management Platform",
    story: "Separate student and faculty workflows, tracked state, and live analytics transform a routine process into a complete operational product.",
    metric: "LIVE / ROLE-AWARE",
    stack: ["Django", "PostgreSQL", "Python"],
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
  },
  {
    zone: "FINAL NODE / CONTACT",
    title: "Open a New Quest",
    subtitle: "The communication channel is live",
    story: "I am looking for applied AI, machine learning engineering, and data-heavy software work where experiments need to become dependable products.",
    metric: "AVAILABLE FOR A GOOD PROBLEM",
    stack: ["Karlskrona", "Sweden", "Open to work"],
  },
];

function QuestWindow({ index, onClose }: { index: number; onClose: () => void }) {
  const quest = quests[index];
  const node = worldNodes[index];
  return (
    <motion.aside className="quest-window" style={{ "--quest": node.color } as React.CSSProperties} initial={{ opacity: 0, scale: .78, x: 100, rotateY: -15 }} animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }} exit={{ opacity: 0, scale: .88, x: 80 }} transition={{ type: "spring", damping: 24, stiffness: 250 }}>
      <div className="quest-window-bar"><span>WORLD LOG / NODE {String(index).padStart(2,"0")}</span><button onClick={onClose} type="button"><X /></button></div>
      <div className="quest-emblem"><i>{index === 0 ? "SS" : index === 5 ? "@" : `0${index}`}</i><span>LOCATION FOUND<br />{node.name}</span></div>
      <div className="quest-content">
        <p>{quest.zone}</p><h2>{quest.title}</h2><h3>{quest.subtitle}</h3><blockquote>{quest.story}</blockquote>
        <div className="quest-reward"><span>RECORDED RESULT</span><strong>{quest.metric}</strong></div>
        <div className="quest-stack">{quest.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {quest.href && <a className="quest-action" href={quest.href} target="_blank" rel="noopener noreferrer">INSPECT SOURCE <ArrowUpRight /></a>}
        {index === 0 && <a className="quest-action" href="/Resume%20-%20Sameen%20Shaik.pdf" download>DOWNLOAD PLAYER CARD <ArrowDownToLine /></a>}
        {index === 5 && <div className="contact-actions"><a href="mailto:sameenshaik17@outlook.com"><Mail /> EMAIL</a><a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer"><Github /> GITHUB</a><a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer"><Linkedin /> LINKEDIN</a></div>}
      </div>
    </motion.aside>
  );
}

export default function Experience() {
  const [started, setStarted] = useState(false);
  const [near, setNear] = useState<number | null>(0);
  const [open, setOpen] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [collected, setCollected] = useState<Set<number>>(new Set());
  const [mapOpen, setMapOpen] = useState(false);

  const inspect = (index: number) => { setOpen(index); setVisited((current) => new Set(current).add(index)); };
  const collect = (index: number) => setCollected((current) => current.has(index) ? current : new Set(current).add(index));
  const travel = (index: number) => { setStarted(true); setOpen(null); setTarget(index); setMapOpen(false); };

  useEffect(() => {
    const interact = (event: KeyboardEvent) => { if ((event.key.toLowerCase() === "e" || event.key === "Enter") && near !== null && open === null && started) inspect(near); };
    window.addEventListener("keydown", interact);
    return () => window.removeEventListener("keydown", interact);
  }, [near, open, started]);

  const setControl = (key: string, active: boolean) => active ? gameControls.add(key) : gameControls.delete(key);

  return (
    <main className="world-game">
      <div className="webgl-world"><GameWorld3D target={target} collected={collected} onArrive={() => setTarget(null)} onNear={setNear} onOpen={inspect} onCollect={collect} /></div>
      <header className="game-hud">
        <div className="player-card"><i>SS</i><span><b>SAMEEN</b><small>EXPLORER · ML ENGINEER</small></span><em><u /></em></div>
        <div className="quest-status"><span>WORLD PROGRESS</span><div>{quests.slice(1,5).map((_, index) => <i key={index} className={visited.has(index+1) ? "complete" : ""} />)}</div><b>{visited.size}/6 NODES</b></div>
        <div className="shard-count"><i>◆</i><span><b>{collected.size}/{skillNodes.length}</b><small>SKILL CRYSTALS</small></span></div>
      </header>

      <AnimatePresence>{!started && <motion.section className="game-intro" exit={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }} transition={{ duration: .8 }}><div className="intro-logo"><i>SS</i><span>THE BUILD<br />ISLANDS</span></div><p>A REAL-TIME 3D PORTFOLIO ADVENTURE</p><h1>ENTER THE<br /><b>WORLD.</b></h1><blockquote>Cross six floating islands. Discover four machine-learning builds. Collect the tools behind them.</blockquote><button type="button" onClick={() => setStarted(true)}>START EXPLORING <ArrowUpRight /></button><small>WASD / ARROWS TO MOVE · E TO INTERACT · CLICK PORTALS · USE MAP TO FAST TRAVEL</small></motion.section>}</AnimatePresence>

      {started && near !== null && open === null && <button className="interact-prompt" type="button" onClick={() => inspect(near)}><i>E</i><span>ENTER NODE</span><b>{worldNodes[near].name}</b></button>}
      <AnimatePresence>{open !== null && <QuestWindow index={open} onClose={() => setOpen(null)} />}</AnimatePresence>

      <button className="map-toggle" type="button" onClick={() => setMapOpen(!mapOpen)}><Map /> WORLD MAP</button>
      <AnimatePresence>{mapOpen && <motion.nav className="world-map" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><div className="map-title"><span>FAST TRAVEL</span><button type="button" onClick={() => setMapOpen(false)}><X /></button></div>{worldNodes.map((node,index)=><button type="button" key={node.name} onClick={() => travel(index)} className={visited.has(index)?"visited":""}><i style={{background:node.color}}>{String(index).padStart(2,"0")}</i><span><b>{node.name}</b><small>{quests[index].zone}</small></span><em>{visited.has(index)?"DISCOVERED":"TRAVEL"}</em></button>)}</motion.nav>}</AnimatePresence>

      <div className="control-hint"><span>MOVE <b>WASD</b></span><span>INTERACT <b>E</b></span><span>DRAG IS NOT REQUIRED</span></div>
      <div className="mobile-dpad">
        <button onPointerDown={() => setControl("arrowup",true)} onPointerUp={() => setControl("arrowup",false)} onPointerCancel={() => setControl("arrowup",false)}><ArrowUp /></button>
        <button onPointerDown={() => setControl("arrowleft",true)} onPointerUp={() => setControl("arrowleft",false)} onPointerCancel={() => setControl("arrowleft",false)}><ChevronLeft /></button>
        <button onPointerDown={() => setControl("arrowdown",true)} onPointerUp={() => setControl("arrowdown",false)} onPointerCancel={() => setControl("arrowdown",false)}><ArrowUp className="down-arrow" /></button>
        <button onPointerDown={() => setControl("arrowright",true)} onPointerUp={() => setControl("arrowright",false)} onPointerCancel={() => setControl("arrowright",false)}><ChevronRight /></button>
      </div>
    </main>
  );
}
