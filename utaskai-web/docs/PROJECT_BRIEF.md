# uTaskAI Project Brief

## Project Summary

**Product name:** uTaskAI  
**Domain:** `uTaskAI.com`  
**Tagline:** **AI helps complete everyday tasks.**

uTaskAI is a personal task-management application that does more than record what a user needs to do. It uses AI to help the user understand, plan, organize, and complete everyday tasks.

The product is intended for personal users rather than business project-management teams.

Examples include:

- Cooking dinner
- Creating a grocery or supply list
- Repairing bare spots in a lawn
- Installing a fence post
- Cleaning and organizing a garage
- Planning a birthday party
- Preparing for a trip
- Handling vehicle maintenance
- Studying a new subject
- Completing personal paperwork

## Core Product Idea

A normal task application records this:

```text
☐ Fix the bare spots in my grass
```

uTaskAI should transform it into an actionable plan:

```text
🌱 Fix the bare spots in my grass
├── Identify the grass type
├── Measure the damaged area
├── Buy seed and starter soil
├── Prepare and seed the area
├── Water the repaired area
└── Continue watering for several weeks
```

The user should be able to save the generated steps as subtasks, add supplies to a shopping list, and create reminders.

## Product Positioning

Primary message:

> **Don't just list it. Get it done.**

Supporting description:

> Add any everyday task and uTaskAI helps you understand it, plan it, shop for it, and finish it—one clear step at a time.

Primary difference from traditional task applications:

> Traditional task applications organize the task. uTaskAI helps the user complete it.

## Target User

The initial target audience is:

> Busy adults who need practical help completing household and everyday-life tasks.

The first version should not target business teams, enterprise project management, or complicated professional workflows.

## Approved Visual Direction

The visual design has been approved.

### Style

- Clean and friendly
- Modern without looking overly technical
- White main content areas
- Generous spacing
- Rounded cards and controls
- Purple, blue, cyan, and pink used for branding and accents
- Dark, highly readable body text
- Subtle gradients and animations

### Approved Color Palette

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

Recommended brand gradient:

```css
background: linear-gradient(
  135deg,
  #5724bd 0%,
  #2f71dd 45%,
  #24c9cd 72%,
  #df59d6 100%
);
```

### Animation Direction

Major section headings can use a short animated gradient underline. Animations should be smooth, subtle, and should not distract from the content. Respect the user's reduced-motion accessibility preference.

### Existing Landing Page

The approved landing-page design is available at:

<https://utaskai-home.whisperhelper5.chatgpt.site>

## Recommended Technology

### Mobile Application

- React Native
- Expo
- TypeScript
- Expo Router
- iOS and Android from one shared mobile project

### Marketing Website

- Next.js
- React
- TypeScript

### Backend

- Java
- Spring Boot
- Spring Security
- PostgreSQL
- REST API
- OpenAPI-generated TypeScript client when practical

### Supporting Services

- OpenAI API for AI assistance
- Expo push notifications
- Apple and Google authentication eventually
- Native Apple App Store and Google Play subscriptions
- A subscription-management service such as RevenueCat may be considered

## Proposed Repository Structure

```text
utaskai/
├── mobile/          # Expo React Native application
├── web/             # Next.js marketing website
├── api/             # Spring Boot backend
├── docs/            # Product and technical documentation
└── PROJECT_BRIEF.md # This document
```

The projects may initially be kept together in one repository to make development and documentation easier.

## MVP Features

The first usable version should include only the features needed to test the main idea.

### 1. Accounts

- Create an account
- Sign in and sign out
- Reset a password
- Delete an account and associated personal data

### 2. Basic Task Management

- Create a task
- Edit a task
- Delete a task
- Mark a task complete
- Set a due date and optional reminder
- View today's tasks
- View all tasks

### 3. AI Help Inside a Task

The user can select actions such as:

- **Create a plan**
- **Break into steps**
- **Make a supply list**
- **Estimate time**
- **Estimate cost**
- **Ask a question**

The interface should provide useful buttons instead of relying only on an empty AI chat box.

### 4. Generated Content

- Convert AI instructions into trackable subtasks
- Convert ingredients or materials into a shopping list
- Save the AI answer with the original task
- Allow the user to edit generated content
- Allow the user to regenerate an unsatisfactory answer

### 5. Reminders

- Task due-date reminders
- Reminders created from an AI plan
- Repeating reminders for appropriate tasks, such as watering new grass

## Initial Mobile Screens

1. Welcome and sign-in
2. Today's tasks
3. All tasks
4. Create or edit task
5. Task details
6. AI Help
7. Shopping and materials lists
8. Account and subscription settings

## Example AI Workflows

### Cooking

**User task:** Cook chicken dinner tonight

Possible AI actions:

- Suggest a recipe
- Create an ingredient list
- Check ingredients the user already has
- Create cooking steps
- Add missing ingredients to a shopping list
- Set a reminder for when cooking should begin

### Lawn Care

**User task:** Fix the bare spots in my grass

The AI may ask:

- What is the user's ZIP code or climate?
- Is the area sunny or shaded?
- What type of grass is present?
- How large is the damaged area?
- What is the user's approximate budget?

Possible output:

- Recommended repair method
- Materials list
- Step-by-step instructions
- Estimated time and cost
- Suitable weather conditions
- Follow-up watering reminders

### Home Project

**User task:** Install a fence post

Possible output:

- Tools and materials
- Preparation checklist
- Step-by-step instructions
- Estimated time and cost
- Safety warnings
- Reminder to verify utilities, property lines, and local requirements

## AI Behavior Requirements

- Ask short follow-up questions when important information is missing.
- Use plain language and manageable steps.
- Avoid unnecessarily long answers.
- Make results editable before saving them.
- Separate general information from safety warnings.
- Clearly state when information is an estimate.
- Never claim certainty when the user's conditions are unknown.
- Avoid presenting medical, legal, financial, electrical, gas, structural, chemical, or power-tool guidance as guaranteed professional advice.
- Recommend a qualified professional when a task appears dangerous or requires licensing.
- Remind users to call the appropriate utility-location service before digging.

## Pricing and Revenue Goal

### Launch Pricing

| Plan | Price | Initial limits and benefits |
|---|---:|---|
| Free | `$0` | Basic tasks and approximately 10 AI assists per month |
| uTaskAI Plus | `$4.99/month` | More AI plans, lists, estimates, and reminders |
| Annual | Approximately `$39.99/year` | Discounted annual access |

Early paid subscribers should keep the founding price while their subscription remains active.

### Initial Business Goal

The first goal is approximately **$400 in monthly profit after expenses**.

Because Apple and Google may retain a percentage of subscription revenue and AI requests have usage costs, the product should:

- Limit free AI usage
- Avoid promising unlimited AI at launch
- Track average AI cost per free and paid user
- Prefer smaller, lower-cost models for ordinary task planning
- Send only the relevant task context to the AI service
- Measure retention before spending heavily on advertising

## Marketing Direction

Do not market the product only as an "AI task manager." Demonstrate the result.

Preferred message:

> Type what you need to do. uTaskAI creates the steps, lists, and reminders needed to finish it.

### Demonstration Ideas

- Turn “Cook chicken tonight” into a recipe, shopping list, and cooking reminder.
- Turn “Fix my grass” into supplies, steps, and watering reminders.
- Turn “Clean my garage” into a manageable two-hour checklist.
- Turn “Prepare for my trip” into booking, preparation, and packing lists.
- Turn “Plan Mom's birthday” into a complete event checklist.

### Initial Marketing Channels

- TikTok demonstrations
- Instagram Reels
- YouTube Shorts
- Helpful posts in appropriate communities
- Shareable AI-generated checklists
- Referral rewards
- Search-friendly free checklist generators on the website

Avoid significant paid advertising until users demonstrate that they will subscribe and continue using the application.

## Landing-Page Waitlist

The current landing-page waitlist is a visual prototype only. It does not yet save email addresses.

Before public marketing, connect it to durable storage and add:

- Email validation
- Duplicate prevention
- Confirmation message
- Privacy disclosure
- Export or basic waitlist management
- Protection against automated spam submissions

## Store-Release Preparation

Before publishing the mobile application, prepare:

- App name and icon
- App Store and Google Play screenshots
- Product descriptions
- Privacy policy
- Terms of service
- Support email and support webpage
- Accurate privacy and data-safety disclosures
- In-app account deletion
- Public account-deletion webpage
- Subscription purchase and restore-purchase flows
- AI disclaimer and safety language
- Beta testing through TestFlight and Google Play testing

## Development Principles

- Keep the first version simple.
- Build the main task-completion workflow before secondary features.
- Use clear names and small components.
- Add comments where the purpose of code may not be obvious.
- Explain technical decisions in plain language.
- Avoid complicated architecture until usage requires it.
- Validate input in both the mobile application and backend.
- Keep AI API keys only on the backend—never place them in the mobile application.
- Add automated tests for important business rules.
- Maintain database migrations in source control.
- Use environment variables for secrets and environment-specific configuration.

## Initial Roadmap

### Phase 1 — Product Foundation

- Finalize brand and landing page
- Create this project brief
- Decide repository structure
- Create mobile, web, and API projects
- Establish shared development conventions

### Phase 2 — Task MVP

- Account creation and authentication
- Basic task CRUD
- Today and All Tasks screens
- PostgreSQL persistence
- API validation and error handling

### Phase 3 — AI Assistance

- Generate plans and steps
- Generate supply and shopping lists
- Save AI results
- Add follow-up questions
- Track and limit AI usage

### Phase 4 — Reminders and Payments

- Push notifications
- Recurring reminders
- Free and Plus usage limits
- Apple and Google subscriptions
- Restore purchases

### Phase 5 — Beta and Release

- Recruit testers
- Measure activation and continued usage
- Fix usability problems
- Finish privacy and store requirements
- Submit Android and iOS applications

## MVP Success Criteria

Continue investing in the product when beta users demonstrate the following behaviors:

- They create real personal tasks, not only test tasks.
- They request AI help more than once.
- They save generated steps or shopping lists.
- They return during a later week.
- At least a small group is willing to pay `$4.99/month`.

If users like the concept but do not pay, identify the most frequently used category and consider focusing the product more narrowly before abandoning the entire idea.

## Non-Goals for the First Version

- Enterprise project management
- Team workload planning
- Gantt charts
- Video meetings
- Complex workplace permissions
- Autonomous purchasing without confirmation
- Automatically hiring contractors
- Supporting every possible integration
- Replacing licensed professionals

## Instructions for a New Codex Chat

Place this file in the root of the repository. Then begin a new Codex chat with:

> Read `PROJECT_BRIEF.md` completely. We are building uTaskAI together. Explain your proposed next step in simple language before changing code. Use React Native with Expo and TypeScript for the mobile app, Next.js for the website, and Spring Boot with PostgreSQL for the backend. Preserve the approved white-first design and purple/blue/cyan/pink brand palette. Keep code organized and add helpful comments where the purpose is not obvious.

