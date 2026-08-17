# uTaskAI Website

This folder contains the public uTaskAI website. It is a separate application named `utaskai-web`.

The current page comes from the approved design in `app/utaskai-ui-handoff`. Keep the wording, colors, spacing, and layout unchanged unless a design change is approved first.

## What You Need

- Node.js 20.19 or newer
- npm

The project currently builds with Node.js 20.11, but one development package asks for Node.js 20.19 or newer. Updating Node.js will prevent compatibility problems later.

## Start the Website

Open a terminal in this folder and run:

```powershell
npm install
npm run dev
```

Then open <http://localhost:3000> in a browser.

## Useful Checks

Check the code for common mistakes:

```powershell
npm run lint
```

Create the same production build that a hosting service will use:

```powershell
npm run build
```

## Important Files

- `src/app/page.tsx` contains the landing-page content and interactive examples.
- `src/app/globals.css` contains the approved colors, spacing, responsive layout, and motion settings.
- `src/app/layout.tsx` contains the page title, description, and favicon settings.
- `public/favicon.svg` is the browser-tab icon.

## Current Waitlist Behavior

The forms currently show a success message in the browser, but they do not save email addresses. Durable storage, duplicate prevention, privacy wording, and spam protection must be added before public marketing begins.
