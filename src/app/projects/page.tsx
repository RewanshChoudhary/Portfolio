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
    <div className="pt-24 pb-14">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Projects
          </h1>
          <p className="max-w-2xl text-lg text-text-secondary">
            Event-driven architectures, real-time data pipelines, and distributed
            messaging.
          </p>
        </div>

        <div className="space-y-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.title} {...project} titleAs="h2" />
          ))}
        </div>
      </div>
    </div>
  );
}
