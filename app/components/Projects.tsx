"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BarChart3, Bot, Cpu, Database, Github } from "lucide-react";

const projects = [
  {
    title: "Attendance Management System",
    tag: "Data product",
    metric: "Real-time analytics",
    problem:
      "Attendance systems usually break down around visibility, role separation, and operational flow.",
    approach:
      "Built a Django application with separate student and faculty experiences, tracked attendance state, and analytics surfaces.",
    outcome:
      "Turned a common admin workflow into an actual product system instead of a thin CRUD interface.",
    tech: ["Django", "PostgreSQL", "Python"],
    icon: Database,
    href: "https://github.com/Sameen-Shaik/Attendance-Management-System-Django",
  },
  {
    title: "Bike Availability Forecasting",
    tag: "Forecasting",
    metric: "163K+ rows modeled",
    problem:
      "Availability prediction needs to reflect real temporal behavior, not just generic regression practice.",
    approach:
      "Built a forecasting workflow on 163K+ records using feature engineering and XGBoost-driven experimentation.",
    outcome:
      "Reached MAE 4.81 and R² 0.61 with a practical model baseline grounded in operational data.",
    tech: ["XGBoost", "Scikit-learn", "Pandas"],
    icon: BarChart3,
    href: "https://github.com/Sameen-Shaik/Dubin-Bikes",
  },
  {
    title: "PCB Defect Detection",
    tag: "Computer vision",
    metric: "97% best accuracy",
    problem:
      "Defect detection is useful only when accuracy and deployment path both stay credible.",
    approach:
      "Used CNN and YOLOv8 models to classify and detect six defect types, then wrapped the workflow through Flask.",
    outcome:
      "Pushed the project closer to a usable inspection tool rather than a stand-alone model demo.",
    tech: ["PyTorch", "YOLOv8", "Flask"],
    icon: Cpu,
    href: "https://github.com/Sameen-Shaik/PCB-Defect-detection-using-CNN",
  },
  {
    title: "RAG-Powered Titanic Chatbot",
    tag: "Applied GenAI",
    metric: "Dual-LLM validation",
    problem:
      "People should be able to interrogate data in natural language without losing reliability.",
    approach:
      "Built a retrieval-augmented chatbot with a dual-LLM validation pattern to improve answer quality.",
    outcome:
      "Demonstrated retrieval design, prompt coordination, and a better UX for exploring structured data.",
    tech: ["LangChain", "LLMs", "RAG"],
    icon: Bot,
    href: "https://github.com/Sameen-Shaik/rag-powered-chatbot",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="section-kicker">Selected Builds</p>
            <h2 className="display-title mt-5 text-4xl sm:text-5xl">
              The project section now behaves more like a launch deck than a card grid.
            </h2>
          </div>
          <a
            href="https://github.com/Sameen-Shaik"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary w-fit"
          >
            <Github size={18} />
            All repositories
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="space-y-6 perspective-strong">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-panel relative overflow-hidden rounded-[34px] p-8 sm:p-10"
              style={{
                transform: `rotateX(${index % 2 === 0 ? "5deg" : "-5deg"}) rotateY(${index % 2 === 0 ? "-6deg" : "6deg"})`,
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(121,230,255,0.1),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,155,94,0.08),transparent_26%)]" />
              <div className="relative z-10 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[26px] border border-[rgba(121,230,255,0.18)] bg-[rgba(255,255,255,0.04)]">
                      <project.icon className="text-cyan" size={28} />
                    </div>
                    <span className="signal-chip">{project.tag}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-4xl leading-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-xs uppercase tracking-[0.22em] text-orange">
                      {project.metric}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[rgba(121,230,255,0.14)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5 text-sm text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4">
                  {[
                    ["Problem", project.problem],
                    ["Approach", project.approach],
                    ["Outcome", project.outcome],
                  ].map(([label, copy]) => (
                    <div
                      key={label}
                      className="rounded-[24px] border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] p-5"
                    >
                      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">
                        {label}
                      </p>
                      <p className="mt-3 text-base leading-8 text-[color:var(--text)]/88">
                        {copy}
                      </p>
                    </div>
                  ))}

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-primary mt-2 w-fit"
                  >
                    Open repository
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
