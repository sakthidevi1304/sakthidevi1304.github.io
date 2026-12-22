import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BrainCircuit, Code2, Database, FlaskConical, Minus, Plus, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const skillAreas: { title: string; flow: string; detail: string; icon: LucideIcon }[] = [
  {
    title: "Java Backend Development",
    flow: "Core Java → Spring Boot → REST APIs",
    detail:
      "I develop backend application features using Java and Spring Boot, applying object-oriented principles, building RESTful APIs, handling CRUD operations, and structuring application logic into maintainable components.",
    icon: Code2,
  },
  {
    title: "Database Management & Integration",
    flow: "SQL → MySQL → H2 Database",
    detail:
      "I work with relational databases to store, retrieve, and manage application data. I write SQL queries, perform database operations, and integrate databases with backend applications.",
    icon: Database,
  },
  {
    title: "Authentication & Authorization",
    flow: "Identity → Role-Based Access → Protected Features",
    detail:
      "I understand how authentication and authorization work together to protect applications. I can design access flows that distinguish user roles and permissions, such as premium and free tiers, and apply those rules consistently across an application and its backend.",
    icon: ShieldCheck,
  },
  {
    title: "API Testing & Quality Assurance",
    flow: "Postman → JUnit → Validation",
    detail:
      "I test REST APIs using Postman, verify request and response behavior, write unit tests with JUnit, and identify issues to improve application reliability and code quality.",
    icon: FlaskConical,
  },
  {
    title: "Data & AI Technologies",
    flow: "Python → Machine Learning → Intelligent Systems",
    detail:
      "My academic background in Artificial Intelligence and Data Science has introduced me to machine learning concepts, data-driven approaches, and intelligent systems. I am continuously exploring their practical applications in software development.",
    icon: BrainCircuit,
  },
  {
    title: "AI-Assisted Development",
    flow: "AI Assistants → Scaffolding → Debugging",
    detail:
      "I use AI coding assistants such as Claude, GitHub Copilot, and Cursor to support development tasks, including scaffolding features and debugging edge cases. I review and refine generated code to keep solutions reliable and maintainable across web and mobile projects.",
    icon: Sparkles,
  },
];

export function Skills() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="skills" className="relative scroll-mt-24 overflow-hidden py-12 md:py-16">
      <div className="blob absolute top-1/3 -right-20 -z-10 h-72 w-72 rounded-full bg-teal/15" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="What I Know"
          description="A closer look at the skills I use and how I apply them."
        />

        <div className="mt-9 space-y-3">
          {skillAreas.map((area, index) => {
            const Icon = area.icon;
            const isOpen = openIndex === index;
            return (
              <article
                key={area.title}
                onMouseEnter={() => setOpenIndex(index)}
                onMouseLeave={() => setOpenIndex((current) => (current === index ? null : current))}
                className={`overflow-hidden rounded-3xl border transition-colors ${isOpen ? "border-primary/45 bg-surface/70" : "border-glass-border bg-background/20 hover:border-primary/25"}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`skill-detail-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center gap-4 px-4 py-5 text-left sm:gap-5 sm:px-6 sm:py-6"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors sm:h-14 sm:w-14 ${isOpen ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                    <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-[10px] tracking-widest text-muted-foreground">/{String(index + 1).padStart(2, "0")}</span>
                    <span className="block font-display text-xl font-semibold sm:text-2xl">{area.title}</span>
                    <span className="mt-1.5 block text-sm text-muted-foreground">{area.flow}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-glass-border text-primary">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`skill-detail-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeInOut" }}
                    >
                      <p className="max-w-3xl border-t border-glass-border px-5 py-5 pl-[4.75rem] text-sm leading-relaxed text-muted-foreground sm:px-6 sm:py-6 sm:pl-[6.25rem] sm:text-base">
                        {area.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
