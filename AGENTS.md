# AGENTS.md

## Project Overview

Sprawl is a framework for crafting fictional universes, taking the form of a wiki. It consists of:
- Markdown wiki pages in `/public/wiki/`
- Plain markdown lore in `/lore/`
- Special agent instructions
- A Wikipedia-like web interface

## Key Principles

1. **Internal rules are law** - Once established, world rules take precedence over real-world logic
2. **Constraints are more useful than endless possibilities** - Limits drive creativity
3. **Consistency beats realism** - Internal coherence matters more than external accuracy
4. **History shapes the present** - Build backward from consequences
5. **Start small and expand outward** - Begin with a core and grow organically
6. **Think in basic survival** - Consider fundamental questions like "what do they eat?"

## Working with This Project

### For Worldbuilding Tasks

When asked to create a new world:
1. Brainstorm with the user about existing scenarios and specific situations
2. Document core world information in `/lore/` (plain markdown) - major events, entities, timeline
3. Transform lore into wiki pages in `/public/wiki/` - "embiggen" with trivia, details, connections
4. Add YAML frontmatter to each wiki page:
   ```yaml
   ---
   title: Page Title
   tags: tag1, tag2, tag3
   ---
   ```

### For Wiki Development

Wiki pages should read like full encyclopedia articles — emulate the style, depth, and structure of Wikipedia (e.g., https://en.wikipedia.org/wiki/Forward_secrecy).

- Wiki pages live in `/public/wiki/` with YAML frontmatter (title, tags)
- Lore in `/lore/` is source of truth for major events/entities
- Wiki pages expand lore into substantial, well-structured entries (typically 1,500–5,000+ words)
- Each article should include multiple sections with rich prose, not just bullet points
- Include subsections like "Background", "History", "Causes", "Course of the War", "Weapons and Tactics", "Casualties", "Aftermath", "See Also", "References"
- Tags enable cross-referencing and discovery

### Building

```bash
bun run build:wiki   # builds _pages.json from wiki files
bun run check       # checks for dead links
bun run build       # builds wiki + CSS
```

### Code Tasks

- Follow personal software philosophy - fork and hack freely
- Maintain the wiki infrastructure and web interface