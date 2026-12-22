import { about, stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-10 md:py-14">
      <div className="section-shell">
        <SectionHeading eyebrow="About" title="Who I Am" />

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 pb-2 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-4xl font-semibold text-primary md:text-5xl">{stat.value}{stat.suffix}</span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <span className="mt-2 h-px w-full bg-glass-border" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {about.paragraphs.map((line) => (
            <article key={line} className="rounded-2xl border-l-2 border-primary bg-surface/70 px-5 py-5 sm:px-6">
              <p className="leading-relaxed text-muted-foreground">{line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
