import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-12 md:py-16">
      <div className="section-shell">
        <SectionHeading eyebrow="Education" title="Where I Studied" />
        <div className="relative mt-12 pl-8 md:pl-10">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-primary via-teal/50 to-transparent md:left-[11px]" />
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div className="relative pb-2">
                <span className="absolute top-2 -left-8 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-background md:-left-10 md:h-6 md:w-6">
                  <GraduationCap size={12} className="text-primary-foreground" />
                </span>
                <div className="surface-card rounded-3xl p-6 md:p-8">
                  <span className="font-mono text-xs tracking-widest text-primary uppercase">
                    {e.period}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-balance">{e.degree}</h3>
                  <p className="mt-1 text-sm text-teal">{e.org}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{e.detail}</p>
                  

                  <div className="mt-5 flex flex-wrap gap-3">
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  🎓 CGPA: {e.cgpa}
                  
                  </span>
                  </div>

                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
