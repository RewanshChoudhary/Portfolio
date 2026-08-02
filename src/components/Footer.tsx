import Link from "next/link";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-text-muted">
          &copy; {currentYear} {siteConfig.name}
        </p>

        <div className="flex items-center gap-6">
          <Link
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted transition-colors hover:text-accent"
            aria-label="GitHub profile"
          >
            <GitHubIcon className="h-5 w-5" />
          </Link>
          <Link
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted transition-colors hover:text-accent"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon className="h-5 w-5" />
          </Link>
          <Link
            href={`mailto:${siteConfig.email}`}
            className="text-text-muted transition-colors hover:text-accent"
            aria-label="Send email"
          >
            <EmailIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
