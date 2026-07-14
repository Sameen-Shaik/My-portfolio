import { ArrowUpRight, Award, GraduationCap, MapPin } from "lucide-react";

const education = [
  {
    degree: "B.S. in Computer Science (Dual Degree)",
    school: "Blekinge Institute of Technology (BTH)",
    location: "Karlskrona, Sweden",
    period: "2025 -- June 2026",
    description: "Advanced studies in computer science with focus on AI and ML systems.",
  },
  {
    degree: "B.Tech in Computer Science",
    school: "Jawaharlal Nehru Technological University (JNTU)",
    location: "India",
    period: "2022 -- 2025",
    description: "Foundation in programming, software engineering, and systems thinking.",
  },
];

const certifications = [
  {
    title: "SQL for Data Science",
    provider: "IBM / edX",
    link: "https://courses.edx.org/certificates/80dfe50c55814fe5a3cb96ce31d5e2f5",
  },
  {
    title: "Introduction to Cloud Computing",
    provider: "IBM / edX",
    link: "https://courses.edx.org/certificates/91b1b81eea22494eb633251cea54643e",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <div className="mb-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="section-kicker">Education Track</p>
            <h2 className="display-title mt-5 text-4xl sm:text-5xl">
              Formal study, but still grounded by building.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 muted-copy">
            The value here is the combination: academic computer science plus project work
            where ideas have to survive contact with interfaces, APIs, and data complexity.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel rounded-[34px] p-8 sm:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(121,230,255,0.08)]">
                <GraduationCap className="text-cyan" size={22} />
              </div>
              <h3 className="font-display text-3xl text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((item) => (
                <article
                  key={item.degree}
                  className="rounded-[26px] border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] p-6"
                >
                  <div className="grid gap-4 md:grid-cols-[0.38fr_1fr]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                        {item.period}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-sm muted-copy">
                        <MapPin size={16} />
                        {item.location}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-white">{item.degree}</h4>
                      <p className="mt-2 text-cyan">{item.school}</p>
                      <p className="mt-3 text-sm leading-7 muted-copy">{item.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-panel-soft rounded-[32px] p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(255,155,94,0.1)]">
                  <Award className="text-orange" size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white">Certifications</h3>
              </div>

              <div className="space-y-4">
                {certifications.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-4 rounded-[24px] border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] p-5 transition-colors hover:border-[rgba(121,230,255,0.28)]"
                  >
                    <div>
                      <h4 className="font-semibold text-white">{cert.title}</h4>
                      <p className="mt-2 text-sm muted-copy">{cert.provider}</p>
                    </div>
                    <ArrowUpRight className="mt-1 text-cyan" size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[32px] p-8">
              <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                Ongoing learning
              </p>
              <p className="mt-4 font-display text-3xl leading-tight text-white">
                Projects are still the fastest way I pressure-test what I know.
              </p>
              <p className="mt-4 text-sm leading-7 muted-copy">
                That is where concepts stop being abstract and start becoming architecture,
                tradeoffs, and maintainable code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
