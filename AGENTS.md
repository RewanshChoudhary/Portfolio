<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Context

## Gotchas & Workarounds
- **Dark Reader hydration attributes** — Dark Reader can inject `data-darkreader-*` attributes and inline CSS variables before React hydrates, especially on `<html>` and SVG icons. Keep `suppressHydrationWarning` on the root `<html>` and shared icon SVG elements so React accepts those extension-mutated attributes without reporting app hydration errors.
