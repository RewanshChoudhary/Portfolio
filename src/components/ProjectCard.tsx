import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps extends Project {
  titleAs?: "h2" | "h3";
}

export default function ProjectCard({
  title,
  date,
  description,
  techStack,
  githubUrl,
  liveUrl,
  titleAs = "h3",
}: ProjectCardProps) {
  const TitleTag = titleAs;

  return (
    <article className="project-entry">
      <header>
        <TitleTag>{title}</TitleTag>
        <time>{date}</time>
      </header>

      <ul>
        {description.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <p className="tech-stack">{techStack.join(" · ")}</p>

      <div className="inline-links" aria-label={`${title} links`}>
        {githubUrl && (
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source
          </Link>
        )}
        {liveUrl && (
          <Link
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live
          </Link>
        )}
      </div>
    </article>
  );
}
