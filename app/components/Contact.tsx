import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "sameenshaik17@outlook.com",
    href: "mailto:sameenshaik17@outlook.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+46 793254110",
    href: "tel:+46793254110",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karlskrona, Sweden",
    href: null,
  },
];

const socials = [
  {
    icon: Github,
    label: "GitHub",
    value: "Sameen-Shaik",
    href: "https://github.com/Sameen-Shaik",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Muhammad Sameen Shaik",
    href: "https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-wrap">
        <div className="glass-panel relative overflow-hidden rounded-[40px] p-8 sm:p-12 lg:p-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(121,230,255,0.12),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,111,180,0.12),transparent_22%)]" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_0.92fr]">
            <div>
              <p className="section-kicker">Contact Channel</p>
              <h2 className="mt-6 font-display text-5xl leading-[0.94] text-white sm:text-6xl">
                If you want someone who cares about both the model and the system around it, let&apos;s talk.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 muted-copy">
                I&apos;m open to machine learning engineering, applied AI, and data-heavy software
                roles where the work needs depth, implementation quality, and visible ownership.
              </p>

              <a href="mailto:sameenshaik17@outlook.com" className="cta-primary mt-8">
                Email me directly
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="grid gap-4">
              <div className="glass-panel-soft rounded-[30px] p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  direct line
                </p>
                <div className="mt-5 space-y-4">
                  {contactInfo.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 rounded-[24px] border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] p-4"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(121,230,255,0.08)]">
                        <item.icon className="text-cyan" size={18} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--muted)]">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a href={item.href} className="mt-1 block text-white">
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-white">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel-soft rounded-[30px] p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  external nodes
                </p>
                <div className="mt-5 space-y-3">
                  {socials.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-[24px] border border-[rgba(121,230,255,0.12)] bg-[rgba(255,255,255,0.03)] px-4 py-4 transition-colors hover:border-[rgba(121,230,255,0.28)]"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="text-cyan" size={18} />
                        <div>
                          <p className="text-sm font-medium text-white">{item.label}</p>
                          <p className="text-sm muted-copy">{item.value}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="text-cyan" size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="section-wrap mt-10 pb-10">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[rgba(121,230,255,0.1)] pt-6 md:flex-row">
          <div className="font-display text-xl tracking-[0.24em] text-white">
            SAMEEN<span className="text-cyan">/LAB</span>
          </div>
          <p className="text-sm muted-copy">
            © {new Date().getFullYear()} Sameen Shaik. Built as a motion-first portfolio system.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Sameen-Shaik"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[rgba(121,230,255,0.12)] p-2 text-[color:var(--muted)] transition-colors hover:text-cyan"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[rgba(121,230,255,0.12)] p-2 text-[color:var(--muted)] transition-colors hover:text-cyan"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="mailto:sameenshaik17@outlook.com"
              className="rounded-full border border-[rgba(121,230,255,0.12)] p-2 text-[color:var(--muted)] transition-colors hover:text-cyan"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
