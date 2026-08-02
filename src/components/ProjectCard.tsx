"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";
import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";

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
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className="group relative rounded-xl border border-border p-5 transition-colors duration-300 hover:border-accent/30 sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <TitleTag
          className={
            titleAs === "h2"
              ? "text-2xl font-bold text-text"
              : "text-xl font-bold text-text"
          }
        >
          {title}
        </TitleTag>
        <span className="shrink-0 font-mono text-sm text-accent">{date}</span>
      </div>

      <div className="mb-4 flex flex-wrap gap-x-3 gap-y-1">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="px-1 py-0.5 font-mono text-xs text-text-secondary"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-secondary">
        {description.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        {githubUrl && (
          <Link
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-all hover:border-accent/40 hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
            Source Code
          </Link>
        )}
        {liveUrl && (
          <Link
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-light"
          >
            <ExternalLinkIcon className="h-4 w-4" />
            Live Demo
          </Link>
        )}
      </div>
    </motion.article>
  );
}
