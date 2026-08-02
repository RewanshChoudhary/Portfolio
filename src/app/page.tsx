"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import ProjectCard from "@/components/ProjectCard";
import SkillBadge from "@/components/SkillBadge";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRightIcon } from "@/components/icons";
import { projectsData, skillsData } from "@/data/projects";
import { siteConfig } from "@/data/site";

const allSkills = Object.values(skillsData).flat();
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
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative flex min-h-screen items-center justify-center pt-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-text sm:text-7xl">
              Rewansh <span className="text-accent">Choudhary</span>
            </h1>
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-xl text-text-secondary sm:text-2xl"
          >
            Backend Engineer
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/projects"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-accent-light"
            >
              View Projects
            </Link>
            {siteConfig.resumeUrl ? (
              <Link
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text transition-all hover:border-accent/40 hover:text-accent"
              >
                Download Resume
              </Link>
            ) : null}
            <Link
              href="/contact"
              className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text transition-all hover:border-accent/40 hover:text-accent"
            >
              Contact
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-12" aria-label="Highlights">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-6 sm:grid-cols-3">
          {highlights.map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-accent">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-medium text-text">{item.label}</p>
                <p className="text-xs text-text-muted">{item.sub}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="py-14" aria-labelledby="featured-heading">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <div className="mb-10">
              <h2
                id="featured-heading"
                className="mb-3 text-3xl font-bold tracking-tight text-text sm:text-4xl"
              >
                Featured Projects
              </h2>
              <p className="text-lg text-text-secondary">
                Backend and distributed systems work.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <AnimatedSection className="mt-8 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-sm text-accent transition-colors hover:text-accent-light"
            >
              View all projects
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-14" aria-labelledby="tech-heading">
        <div className="mx-auto max-w-4xl px-6">
          <AnimatedSection>
            <div className="mb-10">
              <h2
                id="tech-heading"
                className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
              >
                Tech Stack
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {allSkills.map((skill) => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
