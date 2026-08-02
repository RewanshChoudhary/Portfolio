function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  // Vercel system env (available at build/runtime on Vercel)
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/$/, "")}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Rewansh Choudhary",
  url: resolveSiteUrl(),
  email: "rewanshchoudhary57@gmail.com",
  github: "https://github.com/RewanshChoudhary",
  linkedin: "https://linkedin.com/in/rewanshchoudhary",
  /** Google Drive (or other) resume URL from env — never a local static path */
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL ?? "",
};
