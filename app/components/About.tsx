import { Brain, CircuitBoard, Radar, Sparkles, Workflow } from "lucide-react";

const pillars = [
  {
    title: "Systems before screenshots",
    copy:
      "I care about the invisible parts of ML work: pipelines, APIs, evaluation flow, and what happens after the model runs.",
    icon: Workflow,
  },
  {
    title: "Experiments with structure",
    copy:
      "Forecasting, defect detection, and retrieval tools all need different tradeoffs. I like that architecture work as much as the modeling itself.",
    icon: Radar,
  },
  {
    title: "Product-aware engineering",
    copy:
      "I want the result to be usable by someone else, not just technically correct. That changes how I think about interfaces and delivery.",
    icon: CircuitBoard,
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <p className="section-kicker">Operating Model</p>
            <h2 className="display-title text-4xl sm:text-5xl">
              I&apos;m not optimizing for a pretty portfolio. I&apos;m optimizing for a stronger signal.
            </h2>
            <p className="max-w-md text-base leading-8 muted-copy">
              This site is meant to feel closer to a control room than a resume page. That is
              deliberate. It mirrors the kind of work I want to do: technical, layered,
              motion-rich, and visibly engineered.
            </p>
          </div>

          <div className="space-y-6">
            <div className="glass-panel relative overflow-hidden rounded-[34px] p-8 sm:p-10">
              <div className="absolute right-6 top-6 h-32 w-32 rounded-full bg-cyan/10 blur-3xl" />
              <div className="relative z-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(121,230,255,0.1)]">
                    <Brain className="text-cyan" size={22} />
                  </div>
                  <h3 className="font-display text-3xl leading-tight text-white">
                    Building ML systems that hold up outside a notebook.
                  </h3>
                </div>
                <div className="space-y-4 text-base leading-8 muted-copy">
                  <p>
                    I&apos;m currently studying computer science at Blekinge Institute of Technology
                    while building projects that connect modeling, backend implementation, and
                    user-facing delivery.
                  </p>
                  <p>
                    The interesting part for me is where experimentation meets engineering
                    discipline. That intersection is where useful AI products actually start.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {pillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="glass-panel-soft floating-card rounded-[28px] p-6"
                  style={{
                    transform: `rotateX(${index === 1 ? "-2deg" : "2deg"}) rotateY(${index === 2 ? "-5deg" : "5deg"})`,
                  }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,255,255,0.04)]">
                    <pillar.icon className="text-orange" size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 muted-copy">{pillar.copy}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="glass-panel-soft rounded-[30px] p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  What I want more of
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    "Model-backed product features",
                    "Applied AI internal tools",
                    "Forecasting and decision systems",
                    "Backend-heavy ML integration",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-4 text-sm text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-[30px] p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,111,180,0.12)]">
                  <Sparkles className="text-pink" size={20} />
                </div>
                <p className="font-display text-2xl leading-tight text-white">
                  Clean code matters more in ML than people like to admit.
                </p>
                <p className="mt-4 text-sm leading-7 muted-copy">
                  Models change. Requirements change. Well-structured code is what keeps the
                  whole system from turning brittle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
