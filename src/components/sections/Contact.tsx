import { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const channels = [
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "in/sakthidevi-s", href: profile.linkedin },
  { icon: Github, label: "GitHub", value: "Sakthidevi1304", href: profile.github },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");

    setSending(true);
    const body = `Hi Sakthidevi,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0A— ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    setTimeout(() => {
      setSending(false);
      toast.success("Opening your email app", {
        description: "Your message is ready to send.",
      });
      form.reset();
    }, 700);
  };

  const field =
    "w-full rounded-2xl border border-glass-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-12 md:py-16">
      <div className="blob absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-primary/20" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="How to Reach Me"
          description="Open to software engineering and Java backend roles, internships and collaborations."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="glass-panel h-full rounded-3xl p-7">
              <h3 className="text-lg font-semibold">Reach me directly</h3>
              <ul className="mt-6 space-y-4">
                {channels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs tracking-widest text-muted-foreground uppercase">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="block truncate text-sm transition-colors hover:text-primary"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="truncate text-sm">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-7 overflow-hidden rounded-2xl border border-glass-border">
                <div className="relative h-32 bg-[linear-gradient(135deg,color-mix(in_oklab,var(--teal)_22%,transparent),color-mix(in_oklab,var(--primary)_22%,transparent))]">
                  <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:26px_26px]" />
                  <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium">
                    <MapPin size={13} className="text-primary" /> Karur, Tamil Nadu
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="surface-card rounded-3xl p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs tracking-widest uppercase">
                    Name
                  </label>
                  <input id="name" name="name" required className={field} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs tracking-widest uppercase">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={field}
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="subject" className="mb-2 block text-xs tracking-widest uppercase">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  required
                  className={field}
                  placeholder="Opportunity, collaboration, question…"
                />
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="mb-2 block text-xs tracking-widest uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className={`${field} resize-none`}
                  placeholder="Tell me a little about it…"
                />
              </div>
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)] disabled:opacity-60"
              >
                <Send size={16} className={sending ? "animate-pulse" : ""} />
                {sending ? "Preparing…" : "Send Message"}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
