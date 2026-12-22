const featuredSkills = ["JAVA","PYTHON", "SPRING BOOT", "REST APIS", "MAVEN", "HTML5", "CSS3", "BOOTSTRAP", "JAVASCRIPT", "JUNIT", "MYSQL", "POSTMAN", "OOPS", "H2 DATABASE", "GIT"];

export function SkillsMarquee() {
  const items = [...featuredSkills, ...featuredSkills, ...featuredSkills, ...featuredSkills];

  return (
    <div aria-label="Core skills" className="overflow-hidden border-y border-glass-border bg-surface/50 py-4">
      <div className="marquee-track flex w-max items-center gap-5 whitespace-nowrap">
        {items.map((skill, index) => (
          <span key={`${skill}-${index}`} aria-hidden={index >= featuredSkills.length} className="flex items-center gap-5 font-mono text-xs font-semibold tracking-[0.18em] text-muted-foreground sm:text-sm">
            {skill}<span className="text-primary" aria-hidden="true">|</span>
          </span>
        ))}
      </div>
    </div>
  );
}
