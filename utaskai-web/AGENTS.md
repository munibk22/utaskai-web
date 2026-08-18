# uTaskAI Instructions for Codex

## Required Reading

Before making changes, read:

- `docs/PROJECT_BRIEF.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/ROADMAP.md`

If one of these documents is empty, do not invent its requirements. Ask the user for direction.

## Approved Landing-Page Design

The existing uTaskAI landing-page design is approved.

Do not redesign, simplify, replace, or significantly reorganize the landing page unless the user specifically requests a design change.

Preserve the existing:

- White main background
- Purple, blue, cyan, and pink color palette
- Gradients
- Typography
- Spacing
- Rounded cards and buttons
- Mobile application mockup
- Interactive task examples
- $4.99 pricing section
- Animated heading underlines
- Wording and section order
- Desktop and mobile responsiveness
- Reduced-motion accessibility support

## Working Style

- Complete one development step at a time.
- Explain the step in simple language.
- Wait for the user to confirm completion before proceeding to the next step.
- Do not make unrelated changes.
- Use clear names for files, classes, functions, and variables.
- Add helpful comments when the purpose of code is not obvious.
- Avoid unnecessarily complicated explanations or architecture.
- Before editing, briefly explain which files will change.
- After editing, summarize what changed and how it was verified.

## Technology

The planned uTaskAI technology is:

- Next.js, React, and TypeScript for the website
- React Native, Expo, and TypeScript for the mobile application
- Java and Spring Boot for the backend
- PostgreSQL for persistent storage
- OpenAI API access through the backend only

Never place private API keys or database passwords directly in source code.