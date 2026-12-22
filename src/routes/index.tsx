import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
// import { Achievements } from "@/components/sections/Achievements";

const title = "Sakthidevi S — Software Engineer & Java Backend Developer";
const description =
  "Portfolio of Sakthidevi S: Java backend developer with Spring Boot, REST API and SQL internship experience, and a B.Tech in AI & Data Science.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        name: "keywords",
        content:
          "Sakthidevi S, Java Backend Developer, Spring Boot, REST API, Software Engineer, AI and Data Science, portfolio",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sakthidevi S",
          jobTitle: "Software Engineer, Java Backend Developer",
          email: "mailto:sakthidevi.1304@gmail.com",
          telephone: "+91 9443849818",
          address: { "@type": "PostalAddress", addressLocality: "Karur", addressRegion: "Tamil Nadu", addressCountry: "IN" },
          alumniOf: "K.S.Rangasamy College of Technology",
          sameAs: ["https://www.linkedin.com/in/sakthidevi-s/", "https://github.com/Sakthidevi1304"],
          knowsAbout: ["Java", "Spring Boot", "REST APIs", "MySQL", "JUnit", "Python"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <Education />
        {/* <Achievements /> */}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
