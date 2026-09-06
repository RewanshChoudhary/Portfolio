import TimelineItem from "@/components/TimelineItem";
import { skillsData } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Education, technical skills, and background — Rewansh Choudhary.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-heading" aria-labelledby="about-heading">
        <h1 id="about-heading">About</h1>
      </section>

      <section aria-label="Background">
        <p>
          I&apos;m a backend-leaning developer who likes systems that have to
          actually hold up under load — message queues that don&apos;t drop events,
          streams that don&apos;t lag, databases that don&apos;t corrupt state when
          three things happen at once. Most of what I build lives at the
          intersection of Spring Boot, Kafka, and Redis, and I care more about
          getting the concurrency and delivery guarantees right than about
          shipping something that merely looks like it works. Outside of
          coursework at VIT, I spend a lot of time picking apart DSA problems
          and building side projects that force me to hit real distributed-systems
          edge cases.
        </p>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>

        <div className="timeline-list">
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
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading">Technical Skills</h2>

        <div className="skill-list">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category}>
              <h3>{category}</h3>
              <p>{skills.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="achievements-heading">
        <h2 id="achievements-heading">Achievements</h2>

        <ul>
          <li>
            <strong>290+ DSA Problems Solved</strong>
            <br />
            <span className="muted">LeetCode</span>
          </li>
        </ul>
      </section>
    </>
  );
}
