# Agent rules for sprioleau.dev

## Content lives in Sanity: never hard-code it

All site content (experience, bullets, summaries, dates, projects, hero, about, etc.) is driven
from Sanity (project `76u9ka0u`, dataset `production`) and server-side rendered.

- **To change content, update the Sanity record and publish it.** Do not add or override copy,
  bullets, highlights, dates or other values in code (e.g. `src/portfolio/profile.ts`).
- **Publish, don't just draft.** The site reads published documents only. Edit the published
  document (or publish the `drafts.*` copy) so the change goes live.
- **How to edit:**
  - Studio: `pnpm sanity` → http://localhost:3333 (needs the owner's Sanity login), edit, Publish.
  - Scripted: `@sanity/client` with the token from the Sanity CLI login
    (`~/.config/sanity/config.json` → `authToken`). Never print or commit the token.
- **Highlights** in rich text use the `em` decorator on spans in `blockContent`.
- **If Sanity has no field for a value, add the field** to the schema in `src/schemas/` (and the
  type in `src/schemas/types/`), then put the value in Sanity. Don't fall back to a code constant.
- **Rendering:** pages fetch Sanity on the server (`export const dynamic = "force-dynamic"`).
  Keep it that way; don't bake content into static builds or client bundles.
- `src/portfolio/profile.ts` still holds some legacy copy (biography, older-role wording fixes).
  Treat it as debt to migrate into Sanity, not as a pattern to extend.
