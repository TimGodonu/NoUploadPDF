<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->


Use "npm run build:webpack" when checking the build locally.


## Project

NoUploadPDF is a toolbox of PDF tools that run in the browser. Files are never uploaded.

## Layout

Pages live in `src/app`. The tool registry lives in `src/lib/tool-registry.ts`.

## Checks

Run `npm run lint`, `npm run typecheck`, and `npm run build:webpack` to check changes.

## Code style

Keep new code lines under about 120 characters.

Read "docs/requirements.md", "docs/decisions.md", and "docs/tasks.md" at the start of each chat; tick off completed tasks and update decision records when decisions change.
