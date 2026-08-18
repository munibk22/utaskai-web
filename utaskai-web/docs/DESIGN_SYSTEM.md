# uTaskAI Design System

## Design Status

The current uTaskAI landing-page design is approved.

The existing source code is the visual source of truth. Do not redesign the page unless the user specifically requests a change.

## Brand Style

uTaskAI should feel:

- Modern
- Helpful
- Friendly
- Clean
- Personal
- Easy to understand
- AI-powered without looking overly technical

## Brand Message

Primary tagline:

> AI helps complete everyday tasks.

Primary landing-page headline:

> Don't just list it. Get it done.

## Colors

| Purpose | Color |
|---|---|
| Main background | `#FFFFFF` |
| Soft section background | `#F7F6FB` |
| Dark text | `#17152B` |
| Muted text | `#6F6B82` |
| Primary purple | `#5724BD` |
| Electric blue | `#2F71DD` |
| Cyan accent | `#24C9CD` |
| Pink accent | `#DF59D6` |
| Light border | `#E9E6F1` |

## Brand Gradient

Use this gradient for important brand elements:

```css
background: linear-gradient(
  135deg,
  #5724bd 0%,
  #2f71dd 45%,
  #24c9cd 72%,
  #df59d6 100%
);
```

The gradient may be used for:

- The uTaskAI logo
- Primary buttons
- Important icons
- Selected items
- Animated heading underlines
- Small decorative accents

Do not use the full gradient behind large areas of body text.

## Backgrounds

The main background should remain white.

Soft gray or light purple backgrounds may be used to separate sections.

Dark or gradient backgrounds may be used selectively for:

- Pricing sections
- Calls to action
- Footers
- Important promotional areas

## Typography

Use clean, modern, readable typography.

Headings should:

- Be bold
- Use tight letter spacing
- Be easy to scan
- Clearly separate page sections

Body text should:

- Use dark or muted text colors
- Have comfortable line spacing
- Avoid long, dense paragraphs
- Be written in simple language

## Components

Cards should generally use:

- White backgrounds
- Rounded corners
- Light borders
- Soft shadows
- Generous internal spacing

Buttons should generally use:

- Rounded corners
- Clear labels
- Strong color contrast
- Purple-to-blue gradients for primary actions
- Subtle hover movement

Forms should use:

- Clearly visible labels or accessible hidden labels
- Rounded inputs
- Light borders
- Visible focus states
- Friendly validation messages

## Spacing

Use generous whitespace between sections.

Avoid placing too many elements close together.

The interface should feel calm and manageable, especially for users who may already feel overwhelmed by their tasks.

## Animations

Major section headings may have a short animated gradient underline.

Animations should be:

- Subtle
- Smooth
- Purposeful
- Non-distracting

Do not add large or constant animations that make reading difficult.

Always support reduced-motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

## Responsive Design

The website must work on:

- Desktop computers
- Tablets
- Mobile phones

Preserve:

- Readable text sizes
- Touch-friendly buttons
- Proper card stacking
- Mobile navigation behavior
- Responsive forms
- The mobile application mockup

Test important changes at desktop and mobile widths.

## Accessibility

Maintain:

- Sufficient color contrast
- Keyboard-accessible controls
- Visible focus states
- Semantic headings
- Form labels
- Descriptive button text
- Reduced-motion support

Do not communicate important information using color alone.

## Approved Landing-Page Elements

Preserve the existing:

- uTaskAI logo treatment
- Navigation
- Hero section
- “Don't just list it. Get it done.” headline
- Mobile application mockup
- Everyday-task categories
- Three-step explanation
- Interactive task examples
- $4.99 founding-price section
- Early-access section
- Footer
- Animated gradient heading lines

## Protecting the Approved Design

Before making a visual change, Codex should determine whether the user specifically requested it.

Do not automatically:

- Replace the color palette
- Change the typography
- Remove animations
- Rearrange sections
- Rewrite approved wording
- Replace custom components with generic templates
- Introduce a dark main background
- Remove responsive behavior
- Simplify the mobile mockup

Technical changes should preserve the approved visual appearance.
