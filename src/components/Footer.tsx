import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  const [showEmail, setShowEmail] = useState(false);

  useEffect(() => {
    if (!showEmail) return;
    const timer = window.setTimeout(() => setShowEmail(false), 4000);
    return () => window.clearTimeout(timer);
  }, [showEmail]);

  return (
    <footer className="border-t border-glass-border py-8 md:py-12">
      <div className="section-shell">
        <section id="contact" className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-glass-border bg-primary/10 p-6 sm:p-9 md:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-32 h-80 w-80 rounded-full border border-primary/15 after:absolute after:inset-8 after:rounded-full after:border after:border-primary/10" />
          <div className="relative max-w-4xl">
            <p className="mb-4 font-mono text-xs tracking-[0.18em] text-primary uppercase">Let’s connect</p>
            <h2 className="font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl md:text-6xl">
              Have a role or project in mind?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I’m open to software engineering opportunities, Java backend work, and collaborations. Get in touch and tell me what you’re building.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} /> Email Sakthidevi <ArrowUpRight size={16} />
            </a>
            <div className="relative mt-4 flex w-fit items-center gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><Github size={17} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><Linkedin size={17} /></a>
              <a href="https://leetcode.com/u/Sakthidevi13/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60">
                <span className="leetcode-mark" aria-hidden="true" />
              </a>
              <button
                type="button"
                aria-label={showEmail ? "Hide email address" : "Show email address"}
                aria-expanded={showEmail}
                aria-controls="footer-email-address"
                onClick={() => setShowEmail((visible) => !visible)}
                className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"
              >
                <Mail size={17} />
              </button>
              {showEmail && (
                <div id="footer-email-address" role="status" className="absolute left-full top-0 z-10 ml-3 inline-flex whitespace-nowrap rounded-2xl border border-glass-border bg-background px-4 py-3 text-sm text-foreground shadow-lg before:absolute before:top-3 before:-left-1.5 before:h-3 before:w-3 before:rotate-45 before:border-b before:border-l before:border-glass-border before:bg-background">
                  <a href={`mailto:${profile.email}`} className="relative hover:text-primary">{profile.email}</a>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
}
