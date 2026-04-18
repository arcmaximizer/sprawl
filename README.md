# Sprawl

Sprawl is a framework for crafting fictional universes, taking the form of a
wiki. More specifically, it consists of the following components:

- Markdown wiki pages in `public/wiki/`
- Plain markdown lore in `lore/`
- Special agent instructions
- Wikipedia-like web interface

Sprawl embraces the idea of personal software: thanks to AI, one can now easily
hack on and fork existing codebases.

## Usage

Open up your agent harness and tell your agent that you wish to create a new
world. After that, your agent should ask you a set of questions to brainstorm
about this world with you.

These questions include:
- Any existing scenarios to compare it with
- Specific situations

As you go, it will write down this information inside `lore/`. This is not
served by the wiki, but only exists to provide critical world information to
future instances of the model.

You can then transform all of this lore into wiki pages by asking your agent to
do so, creating a 'sprawling' network of pages.

## Building

```bash
bun run build:wiki   # builds _pages.json from wiki files
bun run check        # checks for dead links
```

## Rules of worldbuilding

1. Internal rules are law
2. Constraints are more useful than endless possibilities
3. Consistency beats realism
4. History shapes the present
5. Start small and expand outward
6. Think in basic survival: "what do they eat?"