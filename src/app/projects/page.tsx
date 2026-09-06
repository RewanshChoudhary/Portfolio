import ProjectCard from "@/components/ProjectCard";
import { projectsData } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Distributed systems, real-time pipelines, and backend projects by Rewansh Choudhary.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-heading" aria-labelledby="projects-heading">
        <h1 id="projects-heading">Projects</h1>
        <p>
          Event-driven architectures, real-time data pipelines, and distributed
          messaging.
        </p>
      </section>

      <section aria-label="Project list">
        <div className="project-list">
          {projectsData.map((project) => (
            <ProjectCard key={project.title} {...project} titleAs="h2" />
          ))}
        </div>
      </section>
    </>
  );
}
