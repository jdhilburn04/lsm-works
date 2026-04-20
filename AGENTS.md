<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:claude-seo-skill -->
# Claude SEO — Integrated SEO Analysis Skill

## Location
The Claude SEO skill (v1.9.0) is installed at `.claude-seo-skill/` in the project root.

## Python Environment
Scripts use the venv at `.claude-seo-skill/.venv/bin/python`.

## Available Commands
Run SEO analysis by following the routing in `.claude-seo-skill/skills/seo/SKILL.md`.

Key commands:
- `/seo audit <url>` — Full site audit (15 parallel subagents)
- `/seo page <url>` — Deep single-page analysis
- `/seo technical <url>` — Technical SEO (9 categories)
- `/seo content <url>` — E-E-A-T and content quality
- `/seo schema <url>` — Schema.org detection, validation, generation
- `/seo local <url>` — Local SEO (GBP, citations, reviews, map pack)
- `/seo plan <type>` — Strategic SEO planning
- `/seo cluster <keyword>` — Semantic topic clustering

## Script Execution
```bash
# Fetch a page
.claude-seo-skill/.venv/bin/python .claude-seo-skill/scripts/fetch_page.py <url>

# Parse HTML for SEO elements
.claude-seo-skill/.venv/bin/python .claude-seo-skill/scripts/parse_html.py <file>

# PageSpeed Insights
.claude-seo-skill/.venv/bin/python .claude-seo-skill/scripts/pagespeed_check.py <url> --json
```

## Architecture
- 23 skills in `skills/` (auto-discovered via SKILL.md files)
- 17 subagents in `agents/` 
- 29 Python scripts in `scripts/`
- 12 reference files in `skills/seo/references/`
- Schema templates in `schema/templates.json`

## Key Principles
1. Progressive Disclosure: Load references on-demand, not all at startup
2. Industry Detection: Auto-detect SaaS, e-commerce, local, publisher, agency
3. Security: All scripts call validate_url() for SSRF protection
4. Never recommend deprecated schema types (HowTo, SpecialAnnouncement)
5. Always use INP (not FID) for Core Web Vitals
<!-- END:claude-seo-skill -->

<!-- BEGIN:ui-ux-pro-max-skill -->
# UI/UX Pro Max — Integrated Design Skill

## Location
The UI/UX Pro Max skill is installed at `../ui-ux-pro-max/` (project sibling directory).

## Usage
```bash
python3 ../ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "Project Name"
```
<!-- END:ui-ux-pro-max-skill -->
