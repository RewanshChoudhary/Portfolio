import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projectsData, skillsData } from "@/data/projects";
import { siteConfig } from "@/data/site";

const featuredProjects = projectsData.slice(0, 3);

const highlights = [
  {
    label: "B.Tech IT — VIT Vellore",
    value: "CGPA 8.87",
    sub: "2024 – 2028",
  },
  {
    label: "DSA Problems Solved",
    value: "290+",
    sub: "on LeetCode",
  },
  {
    label: "Currently Building",
    value: "Distributed Systems",
    sub: "Spring Boot & Kafka",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="intro" aria-labelledby="intro-heading">
        <h1 id="intro-heading">Rewansh Choudhary</h1>
        <p className="role">Backend Engineer</p>
        <p>
          Backend-focused developer interested in distributed systems, Spring
          Boot, Kafka, Redis, and reliable backend infrastructure.
        </p>

        <nav className="inline-links" aria-label="Portfolio links">
          <Link href="/projects">Projects</Link>
          {siteConfig.resumeUrl ? (
            <Link
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </Link>
          ) : null}
          <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
          <Link
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </section>

      <section aria-label="Highlights">
        <dl className="highlights">
          {highlights.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
              <dd className="muted">{item.sub}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="featured-heading">
        <div className="section-heading">
          <h2 id="featured-heading">Selected Work</h2>
          <p>Backend and distributed systems work.</p>
        </div>

        <div className="project-list">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <p className="section-link">
          <Link href="/projects">View all projects</Link>
        </p>
      </section>

      <section aria-labelledby="tech-heading">
        <h2 id="tech-heading">Technical Skills</h2>
        <div className="skill-list">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category}>
              <h3>{category}</h3>
              <p>{skills.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
