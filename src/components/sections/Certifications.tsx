import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Award, BadgeCheck, Eye, ExternalLink, X } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export function Certifications() {
  const [selected, setSelected] = useState<(typeof certifications)[number] | null>(null);

  return (
    <>
      <section
        id="certifications"
        className="scroll-mt-24 bg-surface/50 py-12 md:py-16"
      >
        <div className="section-shell">
          <SectionHeading eyebrow="Certificates" title="What I've Achieved" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="surface-card flex h-full gap-4 rounded-3xl p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
                    {i % 2 === 0 ? <Award size={21} /> : <BadgeCheck size={21} />}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold text-balance">{c.title}</h3>
                      <button
                        type="button"
                        onClick={() => setSelected(c)}
                        title="View Certificate"
                        className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary"
                      >
                        <Eye size={17} />
                        <span className="text-sm">View</span>
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-teal">{c.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSelected(null);
            }}
            className="fixed inset-0 z-[80] grid place-items-center bg-background/90 p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate: ${selected.title}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
              className="certificate-preview flex max-h-[96svh] w-[min(94vw,86vh)] flex-col overflow-hidden rounded-2xl"
            >
              <header className="flex shrink-0 items-center justify-between gap-4 bg-surface px-5 py-3 sm:px-7">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{selected.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{selected.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close certificate preview"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-primary/15"
                >
                  <X size={17} />
                </button>
              </header>
              <iframe
                src={`${selected.link}${selected.link.includes(".pdf") ? "#view=FitH&toolbar=0&navpanes=0" : ""}`}
                title={`Certificate preview: ${selected.title}`}
                className="certificate-preview-frame w-full flex-none bg-background"
                style={{ aspectRatio: selected.title.includes("IEEE") ? "16 / 9" : "1.42 / 1" }}
              />
              <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 bg-surface px-5 py-3 text-sm text-muted-foreground sm:px-7">
                <span>If the embedded preview is blocked, open the original certificate.</span>
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-glass-border px-3 py-1.5 font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ExternalLink size={14} /> Open link
                </a>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
