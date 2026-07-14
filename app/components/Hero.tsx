"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useRef } from "react";

const nodes = [
  { label: "forecast systems", orbit: "top-0 left-1/2", delay: 0 },
  { label: "rag pipelines", orbit: "bottom-6 right-3", delay: 1.2 },
  { label: "cv workflows", orbit: "left-6 top-2/3", delay: 0.6 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden pt-28">
      <div className="absolute inset-0">
        <div className="absolute left-[10%] top-32 h-56 w-56 rounded-full bg-cyan/20 blur-[120px] animate-drift" />
        <div className="absolute right-[8%] top-40 h-72 w-72 rounded-full bg-violet/20 blur-[140px] animate-drift-slow" />
        <div className="absolute bottom-8 left-1/3 h-64 w-64 rounded-full bg-orange/15 blur-[140px] animate-pulsebeam" />
      </div>

      <div className="section-wrap relative z-10 pb-24 pt-12 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div style={{ y, opacity }} className="space-y-8">
            <div className="signal-chip">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_#79e6ff]" />
              available for ml engineering roles
            </div>

            <div className="max-w-4xl space-y-6">
              <p className="section-kicker">Machine Learning Engineer · Systems Builder</p>
              <h1 className="display-hero text-5xl leading-[0.92] sm:text-6xl lg:text-[6.8rem]">
                Not a portfolio theme.
                <span className="mt-2 block neon-text">A machine room for my work.</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)] sm:text-xl">
                I build applied AI products with visible structure: data pipelines,
                deployment-minded backends, retrieval systems, and models that connect
                to real interfaces instead of ending as screenshots.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="cta-primary">
                Enter the work
                <ArrowDownRight size={18} />
              </a>
              <a href="#contact" className="cta-secondary">
                Build with me
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "10+", label: "systems shipped" },
                { value: "163K+", label: "rows modeled" },
                { value: "97%", label: "best accuracy" },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel-soft rounded-[26px] p-5">
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="perspective-strong relative min-h-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, rotateX: 18 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="preserve-3d relative mx-auto h-[560px] w-full max-w-[560px]"
            >
              <div className="orbital-ring absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full animate-spin-slow" />
              <div className="orbital-ring absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full animate-spin-reverse" />

              {nodes.map((node) => (
                <motion.div
                  key={node.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: [0, -8, 0] }}
                  transition={{
                    delay: node.delay,
                    duration: 6,
                    repeat: Infinity,
                    repeatType: "mirror",
                  }}
                  className={`glass-panel-soft absolute ${node.orbit} rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan`}
                >
                  {node.label}
                </motion.div>
              ))}

              <motion.div
                animate={{ rotateY: 360, rotateX: [12, 18, 12] }}
                transition={{ rotateY: { duration: 18, repeat: Infinity, ease: "linear" }, rotateX: { duration: 6, repeat: Infinity, repeatType: "mirror" } }}
                className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 preserve-3d"
              >
                <div className="glass-panel absolute inset-0 rounded-[28px] border-[rgba(121,230,255,0.18)]" style={{ transform: "translateZ(72px)" }} />
                <div className="glass-panel absolute inset-0 rounded-[28px] border-[rgba(255,155,94,0.18)]" style={{ transform: "rotateY(90deg) translateZ(72px)" }} />
                <div className="glass-panel absolute inset-0 rounded-[28px] border-[rgba(133,117,255,0.18)]" style={{ transform: "rotateX(90deg) translateZ(72px)" }} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40, y: 40 }}
                animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, repeatType: "mirror" }}
                className="glass-panel absolute right-0 top-10 w-56 rounded-[30px] p-5"
                style={{ transform: "rotateY(-16deg) rotateX(8deg)" }}
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  Active stack
                </p>
                <div className="mt-4 space-y-3">
                  {["PyTorch", "XGBoost", "LangChain", "FastAPI"].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-3 text-sm text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -40, y: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
                className="glass-panel absolute bottom-8 left-0 w-64 rounded-[30px] p-5 data-grid"
                style={{ transform: "rotateY(18deg) rotateX(-10deg)" }}
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  system profile
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-semibold text-cyan">API</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      integration
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-orange">RAG</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      orchestration
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 text-sm text-[color:var(--muted)]">
          <span>Connect</span>
          <a href="https://github.com/Sameen-Shaik" target="_blank" rel="noopener noreferrer" className="cta-secondary px-4 py-2 text-sm">
            <Github size={16} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/" target="_blank" rel="noopener noreferrer" className="cta-secondary px-4 py-2 text-sm">
            <Linkedin size={16} />
            LinkedIn
          </a>
          <a href="mailto:sameenshaik17@outlook.com" className="cta-secondary px-4 py-2 text-sm">
            <Mail size={16} />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
