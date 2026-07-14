import { Brain, Cable, Code2, Database, PanelsTopLeft, Server } from "lucide-react";

const capabilityMap = [
  {
    title: "Core languages",
    icon: Code2,
    copy: "The language layer I use to move between analysis, backend logic, and product implementation.",
    items: ["Python", "SQL", "Java", "C"],
  },
  {
    title: "Modeling and analysis",
    icon: Brain,
    copy: "The experimentation layer for regression, feature work, and deep learning pipelines.",
    items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "PyTorch", "Feature Engineering"],
  },
  {
    title: "Retrieval and LLM workflows",
    icon: Database,
    copy: "The retrieval layer for embeddings, prompt orchestration, and conversational interfaces.",
    items: ["RAG", "LangChain", "Prompt Engineering", "Chroma", "Pinecone", "Embeddings"],
  },
  {
    title: "Backend and APIs",
    icon: Server,
    copy: "The application layer where ML logic becomes accessible and testable.",
    items: ["Django", "Flask", "FastAPI", "REST APIs"],
  },
  {
    title: "Interfaces and visualization",
    icon: PanelsTopLeft,
    copy: "The display layer for dashboards, insights, and model interaction surfaces.",
    items: ["Matplotlib", "Seaborn", "Streamlit", "Gradio"],
  },
  {
    title: "Tooling and infrastructure",
    icon: Cable,
    copy: "The support layer that keeps work reproducible, deployable, and maintainable.",
    items: ["Git", "Docker", "Linux", "PostgreSQL", "SQLite", "Pytest"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <div className="mb-12 grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
            <p className="section-kicker">Capability Matrix</p>
            <h2 className="display-title mt-5 text-4xl sm:text-5xl">
              The stack is shown as layered capability, not a pile of badges.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 muted-copy">
            Each block has a role in the system: model, retrieval, backend, interface,
            or infrastructure. That framing is more honest and more useful than a standard
            skills cloud.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {capabilityMap.map((block, index) => (
            <article
              key={block.title}
              className="glass-panel-soft floating-card rounded-[30px] p-6"
              style={{
                transform: `translateY(${index % 3 === 1 ? "12px" : "0px"}) rotateX(${index % 2 === 0 ? "4deg" : "-4deg"}) rotateY(${index % 2 === 0 ? "-4deg" : "4deg"})`,
              }}
            >
              <div className="mb-5 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(121,230,255,0.08)]">
                  <block.icon className="text-cyan" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{block.title}</h3>
                  <p className="mt-2 text-sm leading-7 muted-copy">{block.copy}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {block.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5 text-sm text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
