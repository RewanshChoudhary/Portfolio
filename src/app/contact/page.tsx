import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rewansh Choudhary via email, LinkedIn, or GitHub.",
};

const contactLinks: {
  label: string;
  value: string;
  href: string;
}[] = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/rewanshchoudhary",
    href: siteConfig.linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/RewanshChoudhary",
    href: siteConfig.github,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-heading" aria-labelledby="contact-heading">
        <h1 id="contact-heading">Contact</h1>
        <p>Reach out by email or through the following profiles.</p>
      </section>

      <section aria-label="Contact links">
        <dl className="contact-list">
          {contactLinks.map((link) => {
            const isMailto = link.href.startsWith("mailto:");
            return (
              <div key={link.label}>
                <dt>{link.label}</dt>
                <dd>
                  <a
                    href={link.href}
                    target={isMailto ? undefined : "_blank"}
                    rel={isMailto ? undefined : "noopener noreferrer"}
                  >
                    {link.value}
                  </a>
                </dd>
              </div>
            );
          })}
        </dl>
      </section>
    </>
  );
}
