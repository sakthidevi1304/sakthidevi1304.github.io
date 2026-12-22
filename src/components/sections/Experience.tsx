import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden bg-surface/50 py-12 md:py-16"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've Worked"
        />
        <div className="relative mt-12 space-y-6 pl-8 md:pl-10">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-primary via-teal/50 to-transparent md:left-[11px]" />
          {experience.map((job, i) => (
            <Reveal key={job.org} delay={i * 0.1}>
              <div className="relative">
                <span className="absolute top-3 -left-8 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-background md:-left-10 md:h-6 md:w-6">
                  <Briefcase size={12} className="text-primary-foreground" />
                </span>
                <article className="surface-card rounded-3xl p-6 md:p-8">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:flex-wrap sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-balance">{job.role}</h3>
                      <p className="mt-1 text-sm text-teal">{job.org}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-mono text-xs tracking-widest text-primary uppercase">
                        {job.period}
                      </span>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin size={12} /> {job.location}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-glass-border bg-background/60 px-3 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
