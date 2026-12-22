import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, FileText, Github, Plus, X } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

function externalHref(url: string) {
  if (!url || url === "#") return "#";
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const travelRef = useRef(0);
  const [sectionHeight, setSectionHeight] = useState("auto");

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    let frame = 0;
    const measure = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (mobile || reduced) {
        travelRef.current = 0;
        section.style.height = "auto";
        setSectionHeight("auto");
        track.style.transform = "none";
        setProgress(0);
      } else {
        const travel = Math.max(0, track.scrollWidth - pin.clientWidth);
        travelRef.current = travel;
        const height = window.innerHeight + travel;
        section.style.height = `${height}px`;
        setSectionHeight(`${height}px`);
      }
      update();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (travelRef.current <= 0) return;
        const rect = section.getBoundingClientRect();
        const distance = Math.max(1, section.offsetHeight - window.innerHeight);
        const amount = Math.min(1, Math.max(0, -rect.top / distance));
        track.style.transform = `translate3d(${-travelRef.current * amount}px, 0, 0)`;
        setProgress(amount);
      });
    };

    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(pin);
    observer.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="projects" style={{ height: sectionHeight }} className="projects-scroll relative scroll-mt-24">
      <div className="blob pointer-events-none absolute top-20 -left-24 -z-10 h-72 w-72 rounded-full bg-primary/20" />
      <div ref={pinRef} className="projects-pin">
        <div className="projects-heading section-shell">
          <SectionHeading
            eyebrow="Projects"
            title="What I've Built"
            description="From clinical record APIs to encrypted file distribution — each project pushed a different part of the stack."
          />
        </div>
        <div className="projects-window">
          <div ref={trackRef} className="projects-track">
            {projects.map((project, index) => {
              if ("placeholder" in project && project.placeholder) {
                return (
                  <article key={project.title} className="project-panel project-placeholder flex flex-col items-center justify-center rounded-3xl p-8 text-center">
                    <span className="font-mono text-xs tracking-[0.24em] text-primary uppercase">0{index + 1} / 05</span>
                    <div className="mt-6 grid h-16 w-16 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-3xl font-light text-primary" aria-hidden="true">+</div>
                    <h3 className="mt-5 font-display text-xl font-semibold">Reserved for a future project</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">More work will be added here.</p>
                  </article>
                );
              }

              return (
                <motion.article
                  key={project.title}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="project-panel surface-card group flex flex-col rounded-3xl p-5 sm:p-7 lg:flex-row lg:items-center lg:gap-10 lg:p-10"
                >
                  <div className="project-art relative overflow-hidden rounded-2xl lg:w-[48%]">
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                    ) : (
                      <div className="grid h-full place-items-center" style={{ background: project.accent === "teal" ? "linear-gradient(135deg, color-mix(in oklab, var(--teal) 30%, transparent), transparent)" : "linear-gradient(135deg, color-mix(in oklab, var(--primary) 30%, transparent), transparent)" }}>
                        <span className="font-display text-7xl font-bold opacity-25">0{index + 1}</span>
                      </div>
                    )}
                    <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-background/75 px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase backdrop-blur-md">{project.tag}</span>
                    <span className="project-number absolute right-4 bottom-3 font-mono text-5xl font-semibold">0{index + 1}</span>
                  </div>

                  <div className="flex min-h-0 flex-1 flex-col justify-center py-5 lg:py-0">
                    <span className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Selected work / 0{index + 1}</span>
                    <h3 className="mt-2 font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((technology) => <li key={technology} className="rounded-full border border-glass-border bg-muted/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">{technology}</li>)}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {"live" in project ? <a href={externalHref(project.live)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"><ExternalLink size={13} /> Live</a> : null}
                      {"download" in project && project.download ? <a href={project.download} download className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"><ExternalLink size={13} /> Download App</a> : null}
                      {project.github ? <a href={externalHref(project.github)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-glass-border px-4 py-2.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"><Github size={13} /> GitHub</a> : null}
                      {"documentation" in project ? <a href={externalHref(project.documentation)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-glass-border px-4 py-2.5 text-xs font-semibold transition-colors hover:border-primary/50 hover:text-primary"><FileText size={13} /> Documentation</a> : null}
                      {project.highlights.length > 0 ? <button type="button" onClick={() => setOpen(index)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"><Plus size={13} /> Read More</button> : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
        <div className="projects-progress section-shell" aria-hidden="true">
          <div className="h-px flex-1 overflow-hidden rounded-full bg-glass-border"><div className="h-full origin-left bg-primary transition-transform duration-100" style={{ transform: `scaleX(${progress})` }} /></div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && projects[open] && "highlights" in projects[open] && projects[open].highlights.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-background/70 p-4 backdrop-blur-sm" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={projects[open]!.title}>
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()} className="glass-panel max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-balance">{projects[open]!.title}</h3>
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted"><X size={15} /></button>
              </div>
              <p className="mt-4 leading-relaxed text-muted-foreground">{projects[open]!.description}</p>
              <ul className="mt-5 space-y-2.5">
                {projects[open]!.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{highlight}</li>)}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {"tech" in projects[open]! && projects[open]!.tech.map((technology) => <li key={technology} className="rounded-full bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground">{technology}</li>)}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
