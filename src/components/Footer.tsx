import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        &copy; {currentYear} {siteConfig.name}
      </p>

      <nav className="inline-links" aria-label="Footer links">
        <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </Link>
        <Link href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </Link>
        <Link href={`mailto:${siteConfig.email}`}>Email</Link>
      </nav>
    </footer>
  );
}
