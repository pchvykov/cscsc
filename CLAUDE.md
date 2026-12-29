# CLAUDE.md - complexitycontemplation.org

Astro static site (pinned `astro` in package.json). `npm install`, then `npm run dev` / `npm run build` (output in `dist/`).

## Where things live
- `src/content/<collection>/*.md` - all content. One file per event, post, video, person, publication, resource row. Schemas in `src/content.config.ts`; the build fails on a malformed entry.
- `src/content/pages/**.md` - free-standing pages; `path:` in frontmatter is the URL. `_hub.md` files hold the intro text of index pages that are built by templates.
- `src/pages/` - templates and index pages. `src/data/site.ts` - nav, footer and external links (one place).
- `src/styles/global.css` - all tokens and shared components; `home.css` only for the home page.
- `public/` - files served as-is: the vision animation (`/vision/`), CCS26 QR pages (`/ccs26/`), page images (`/media/`), home/card images (`/assets/`).

## Writing content: the building blocks
Markdown for text. For anything more, use these few HTML wrappers (leave a blank line inside each so Markdown still works) - nothing else, so every page looks like the same site:
- `<div class="standfirst">` - the opening line of a page, set large. On a blog post it holds where the post comes from (the call, who was there) and is set small and italic; for such a line on another page write `<div class="standfirst source">`.
- `<section class="panel">` starting with a `##` heading - a titled section.
- `<aside class="note">` - a short aside to the main text.
- `<div class="columns" style="--cols:1fr 1fr">` with `<div class="col">` children - side by side; put `<div class="card-box">` in each col for a grid of parallel items.
- `<details class="toggle"><summary>Title</summary><div class="body">...</div></details>` - an accordion row (HTML only inside `<summary>`).
- `<a class="page-link" href="...">Title</a>` - a link to another page, as an index row; `<a class="more-link" href="...">See more ...</a>` - a button-style link.
- `<dl class="terms">` with `<div><dt>Term</dt><dd>Definition</dd></div>` - term/definition lists (glossary).
- Research themes: add `data-theme-id="relational|agency|imaginaries|practice|epistemology"` to a `<section class="panel">` and it takes that theme's number, colour and glyph (defined once in `src/data/themes.ts`, glyphs in `public/assets/glyphs/`). Colour is used only for themes.
- Ink marks: a section without a theme gets a small muted icon picked from its heading - one symbol per topic, never repeated on a page (vocabulary in `src/data/marks.ts`, drawings in `public/assets/marks/`, same hand-inked style as the theme glyphs); override with `data-mark="<name>"` on the `<section class="panel">`. Template section heads use `<Mark for="Heading" />`. Dividers (heading rules, paragraph `---`, footer) carry the ensō in CSS - nothing to hand-write.
- Applied automatically to every page by `src/lib/enhance.ts` (don't hand-write these): sections are numbered; a page with 3+ sections (or 4+ main headings) gets a section map under its opening line; a reference (heading, summary, optional italic author line, link line) becomes a compact entry; a toggle holding several references shows the count.
- No emoji as icons, no colour classes. Headings start at `##` (the page title is the h1) and don't skip levels.
- Also applied by `enhance.ts`, so Notion-shaped text reads right without hand markup: a page opening with a quote, or a heading plus an italic line, gets them as its standfirst; a short all-bold line becomes a label (`.lead-in`), or under a heading, that heading's question (`.dek`); a list whose items open with a bold name becomes labelled items (`.leads`); a card's opening link or bold name becomes its title (`.ct`).

## Design rules (site-wide)
- **Accent colour** only where it means something: research themes, section numbers, the Join button, the current page, an open toggle, links on hover. Labels, list dashes, arrows and counts are muted. One solid accent button per view (Join).
- **Type:** the display face (Cormorant) at 1.3rem and up; smaller labels in the body face (Source Serif, 600). Text keeps the reading measure (`--measure`); grids and tables may use the full column.
- **Boxes mean something:** a framed, coloured section is a research theme; other sections are a quiet tint without a frame; a lone card outside a grid is an aside.
- **Icons are ink marks, one per topic.** Every icon is hand-inked in the theme-glyph style (48px viewBox, round caps, the shared `#ink` turbulence filter, strokes ~2-3.4) and drawn in muted ink - colour stays with the five themes. A mark never repeats on one page; across the site it is shared only by headings on the same subject (all "people" headings, all "talks"...). The six site sections (`sectionMark`) own their marks and headings never use them. A new topic gets a new drawing plus a rule in `src/data/marks.ts`, not a stretched existing mark. Marks are decorative only (`aria-hidden`), never the sole carrier of meaning.
- **Dividers come from the ensō.** Heading rules start from a small ensō and fade out; a paragraph divider is a centred ensō between two short strokes; the footer opens on a centred ensō. Rules fade rather than stop hard. Reuse these, don't invent new divider styles.
- **Decoration never moves layout.** Marks and dividers sit inside existing rows (negative margins, absolute pseudo-elements, `border-image`) so adding or changing them adds no height and moves no text.
- **Phone is a first-class view (390 px).** Nothing may run past the screen edge: long unbroken strings get `overflow-wrap: anywhere`; a row with a title and a side link wraps the link below on phones. Check at a true 390 px viewport - headless Chrome clamps windows narrower than ~500 px, so load the page in a 390 px iframe instead.
- **Recordings show their frame.** Any page listing videos (videos page, the Recordings section of every gathering page) uses the `.cards` / `.card` thumbnail markup (YouTube `mqdefault.jpg` + kind/duration + title), never a bare text link. New templates that list videos copy it.
- **Reading-column styles never reach components.** `.prose` element rules are written as `.prose :where(x):not(:where(UI) *)`; a new component root (a list, card grid, panel built by a template) goes into that UI list in `global.css`.

## Adding new content
When CSCSC puts out something new (video, call, event, post, publication, gathering), follow `.claude/skills/site-update/SKILL.md`.

**Standing rule: an upcoming event always carries its practical details on the site** - time (with timezone, plus a second zone for the list) and the join link (online) or place - as the first line of its body, wrapped in `<div class="until-end">` so it disappears after the event. Take them from the announcement email draft or `LINKS.md` in the community repo; if either is missing, ask rather than guess.

## Design review
After a design change or a new kind of block, run the `design-critic` agent (`.claude/agents/design-critic.md`) on desktop (1280 px) and phone (390 px) screenshots of the affected page types. It checks for both failure modes - the wall of undifferentiated text and the Notion-style patchwork of colours and boxes - and returns site-wide fixes.

## Rules
- Text migrated from Notion stays verbatim. New copy follows the voice guide (prose-style) and gets Pavel's review.
- No personal email addresses or other PII in this public repo. Contact email is obfuscated (`a.mail` with data-u / data-d).
- Images: webp, under ~600 KB, in `public/media/` or `public/assets/`.

## Commit Rule: Every Step
```bash
git add -A && git commit -m "Prefix: description" && git pull --rebase && git push
```
Prefixes: `Add:` / `Update:` / `Complete:` / `Fix:` / `Archive:`
