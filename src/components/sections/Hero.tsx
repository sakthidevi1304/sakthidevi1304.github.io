import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, FolderGit2, Mail, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import profileImg from "../../assets/profile.jpeg";

function Typewriter({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length] ?? "";
    const done = !deleting && text === word;
    const cleared = deleting && text === "";
    const delay = done ? 1600 : cleared ? 200 : deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (done) return setDeleting(true);
      if (cleared) {
        setDeleting(false);
        setIndex((i) => i + 1);
        return;
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className="text-gradient font-display">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-primary align-middle text-transparent">|</span>
    </span>
  );
}

export function Hero() {
  const [showEmail, setShowEmail] = useState(false);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    if (!showEmail) return;
    const timer = window.setTimeout(() => setShowEmail(false), 4000);
    return () => window.clearTimeout(timer);
  }, [showEmail]);

  return (
    <section id="home" className="hero-aura relative overflow-hidden pt-28 pb-5 md:pt-36 md:pb-5">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-surface px-3 py-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" /> Open to Software Engineering roles
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.05 }} className="mt-6 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I'm<br /><span className="text-gradient">Sakthidevi S</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="mt-4 text-xl font-medium sm:text-2xl md:text-3xl">
            <Typewriter words={profile.roles} />
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {profile.summary}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28 }} className="mt-9 flex flex-wrap gap-3">
            <a href="/Sakthidevi-S-Resume.pdf" target="_blank" rel="noreferrer" type="application/pdf" aria-label="View resume PDF in a new tab" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 hover:shadow-[var(--shadow-glow)]"><Download size={17} /> View Resume</a>
            <button type="button" onClick={() => scrollTo("projects")} className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-surface px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/50"><FolderGit2 size={17} /> View Projects</button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }} className="mt-8">
            <div className="relative flex w-fit items-center gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><Github size={17} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><Linkedin size={17} /></a>
              <a href="https://leetcode.com/u/Sakthidevi13/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><span className="leetcode-mark" aria-hidden="true" /></a>
              <button type="button" aria-label={showEmail ? "Hide email address" : "Show email address"} aria-expanded={showEmail} aria-controls="intro-email-address" onClick={() => setShowEmail((visible) => !visible)} className="grid h-10 w-10 place-items-center rounded-full border border-primary/25 text-primary transition-colors hover:border-primary/60"><Mail size={17} /></button>
              {showEmail && (
                <div id="intro-email-address" role="status" className="absolute left-full top-0 z-10 ml-3 inline-flex whitespace-nowrap rounded-2xl border border-glass-border bg-background px-4 py-3 text-sm text-foreground shadow-lg before:absolute before:top-3 before:-left-1.5 before:h-3 before:w-3 before:rotate-45 before:border-b before:border-l before:border-glass-border before:bg-background">
                  <a href={`mailto:${profile.email}`} className="relative hover:text-primary">{profile.email}</a>
                </div>
              )}
            </div>
            <span className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={15} /> {profile.location}</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-md">
          <div className="portrait-frame relative aspect-square rounded-full p-2">
            <img src={profileImg} alt="Portrait of Sakthidevi S" width={1024} height={1024} className="relative h-full w-full rounded-full object-cover shadow-[var(--shadow-lift)]" />
          </div>
        </motion.div>
      </div>

      <div className="mt-8">
        <SkillsMarquee />
      </div>
    </section>
  );
}
