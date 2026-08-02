import AnimatedSection from "@/components/AnimatedSection";
import TimelineItem from "@/components/TimelineItem";
import SkillBadge from "@/components/SkillBadge";
import { skillsData } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Education, technical skills, and background — Rewansh Choudhary.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-14">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
            About
          </h1>
        </div>

        <AnimatedSection className="mb-12">
          <p className="text-lg leading-relaxed text-text-secondary">
            I&apos;m a backend-leaning developer who likes systems that have to
            actually hold up under load — message queues that don&apos;t drop events,
            streams that don&apos;t lag, databases that don&apos;t corrupt state when
            three things happen at once. Most of what I build lives at the
            intersection of Spring Boot, Kafka, and Redis, and I care more about
            getting the concurrency and delivery guarantees right than about
            shipping something that merely looks like it works. Outside of
            coursework at VIT, I spend a lot of time picking apart DSA problems
            and building side projects that force me to hit real
            distributed-systems edge cases.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-12" delay={0.1}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-text">
              Education
            </h2>
          </div>

          <div className="ml-2">
            <TimelineItem
              date="July 2024 – July 2028"
              title="Vellore Institute of Technology, Vellore"
              subtitle="B.Tech in Information Technology"
              highlight="CGPA: 8.87"
            />
            <TimelineItem
              date="June 2022 – April 2024"
              title="Emerald Heights International School, Indore"
              subtitle="11th–12th Grade (CBSE)"
              highlight="Class XII: 94.8%"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-12" delay={0.2}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-text">
              Technical Skills
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {Object.entries(skillsData).map(([category, skills]) => (
              <div key={category}>
                <h3 className="mb-3 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {skills.map((skill) => (
                    <SkillBadge key={skill} name={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-text">
              Achievements
            </h2>
          </div>

          <div>
            <p className="font-semibold text-text">290+ DSA Problems Solved</p>
            <p className="text-sm text-text-secondary">LeetCode</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
