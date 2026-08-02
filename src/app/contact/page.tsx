import AnimatedSection from "@/components/AnimatedSection";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";
import type { ComponentType, SVGProps } from "react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rewansh Choudhary via email, LinkedIn, or GitHub.",
};

const contactLinks: {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    Icon: EmailIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rewanshchoudhary",
    href: siteConfig.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: "github.com/RewanshChoudhary",
    href: siteConfig.github,
    Icon: GitHubIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24 pb-14">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-12">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Contact
          </h1>
          <p className="max-w-2xl text-lg text-text-secondary">
            Reach out by email or on LinkedIn and GitHub.
          </p>
        </div>

        <div className="mb-12 grid gap-8 sm:grid-cols-3">
          {contactLinks.map((link, i) => {
            const isMailto = link.href.startsWith("mailto:");
            return (
              <AnimatedSection key={link.label} delay={i * 0.1}>
                <a
                  href={link.href}
                  target={isMailto ? undefined : "_blank"}
                  rel={isMailto ? undefined : "noopener noreferrer"}
                  className="group flex flex-col items-center text-center transition-colors"
                >
                  <div className="mb-2 text-accent transition-colors group-hover:text-accent-light">
                    <link.Icon className="h-5 w-5" />
                  </div>
                  <p className="mb-1 font-mono text-sm font-semibold text-accent">
                    {link.label}
                  </p>
                  <p className="break-all text-sm text-text-secondary group-hover:text-text">
                    {link.value}
                  </p>
                </a>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.3} className="text-center">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-accent-light"
          >
            <EmailIcon className="h-5 w-5" />
            Email
          </a>
        </AnimatedSection>
      </div>
    </div>
  );
}
