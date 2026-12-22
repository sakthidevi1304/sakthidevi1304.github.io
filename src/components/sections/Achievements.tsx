// import { Brain, Briefcase, Coffee, Rocket, Server } from "lucide-react";
// import type { LucideIcon } from "lucide-react";
// import { achievements } from "@/data/portfolio";
// import { Reveal } from "@/components/Reveal";
// import { SectionHeading } from "@/components/SectionHeading";

// const icons: Record<string, LucideIcon> = { Briefcase, Server, Brain, Coffee, Rocket };

// export function Achievements() {
//   return (
//     <section id="achievements" className="scroll-mt-24 py-24 md:py-32">
//       <div className="section-shell">
//         <SectionHeading
//           eyebrow="Achievements"
//           title="Highlights so far"
//           description="Milestones that shaped how I build software."
//         />
//         <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {achievements.map((a, i) => {
//             const Icon = icons[a.icon] ?? Rocket;
//             return (
//               <Reveal key={a.title} delay={i * 0.07}>
//                 <div className="surface-card group h-full rounded-3xl p-6">
//                   <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal/15 text-teal transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
//                     <Icon size={20} />
//                   </span>
//                   <h3 className="mt-5 text-base font-semibold">{a.title}</h3>
//                   <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.detail}</p>
//                 </div>
//               </Reveal>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
