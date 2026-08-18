# uTaskAI MVP Action Plan

## Purpose

This plan turns `PROJECT_BRIEF.md` into an implementation sequence for a small, testable mobile product. The MVP should prove one central promise:

> A user can enter an everyday task and quickly turn it into editable steps, a useful shopping list, and timely reminders.

The plan intentionally favors learning and a reliable core workflow over a large feature set.

## Current State

- The product audience, positioning, visual direction, preferred technology, and broad MVP are defined.
- The approved landing page is a visual prototype; its waitlist does not persist submissions.
- The repository currently contains the project brief but no application projects.
- The project brief contains some incorrectly decoded characters (emoji, smart punctuation, and tree-drawing symbols). Normalize the file to UTF-8 before reusing its copy in the products.
- The linked landing page could not be inspected from the current development environment. Review it manually during product setup and capture its reusable assets, typography, spacing, and responsive behavior.

## Working Assumptions

These assumptions keep implementation moving, but the open decisions at the end should be confirmed before their related work begins.

- Finish the website requirements first. Start the mobile app only after the website is complete.
- Use a monorepo with `utaskai-web`, `utaskai-mobile`, `utaskai-api`, and `docs` directories.
- Launch in US English and USD, initially for the United States.
- Support email/password authentication first. Add Apple and Google sign-in when store requirements or beta feedback justify it.
- Use server-generated notification schedules with Expo push delivery; the backend remains the source of truth for reminders.
- Treat AI output as a draft. Nothing becomes a subtask, shopping item, or reminder until the user reviews and confirms it.
- Defer subscriptions until the core workflow is usable and AI usage can be measured; enforce server-side free limits from the first AI-enabled beta.

## MVP Scope

### Must Have for the First Private Beta

- Account registration, sign-in, password reset, sign-out, and account deletion.
- Create, edit, complete, and delete tasks.
- Today and All Tasks views.
- Due dates and one-time reminders.
- Task detail screen with explicit AI actions: create a plan, break into steps, make a supply list, estimate time, estimate cost, and ask a question.
- Short AI follow-up questions when essential context is missing.
- Review and edit generated results before saving.
- Save generated subtasks and shopping-list items.
- Regenerate an AI result.
- Record AI usage, latency, model, outcome, and estimated cost without storing unnecessary sensitive prompt data.
- Basic accessibility, error handling, loading states, offline-safe edits, and privacy controls.

### Must Have Before Public Store Release

- Recurring reminders.
- Free/Plus entitlements, native purchases, and restore purchases.
- Durable waitlist, privacy policy, terms, support page, and public account-deletion page.
- App Store and Google Play disclosures, screenshots, descriptions, and beta tracks.
- Abuse prevention, AI safety review, monitoring, backups, and production runbooks.

### Explicitly Deferred

- Teams and shared projects.
- Calendar, email, retailer, smart-home, or contractor integrations.
- Autonomous purchases or bookings.
- Rich category-specific expert systems.
- Web application parity with the mobile app.
- Social features and public task feeds.

## Core User Journey

1. The user creates an account and lands on Today.
2. The user enters a task in plain language, optionally adding a due date.
3. The task detail screen suggests relevant AI actions.
4. The user selects an action; the system asks at most a few essential follow-up questions.
5. The AI returns a concise, structured draft with assumptions and safety notes separated from the actionable content.
6. The user edits and confirms all or part of the draft.
7. Confirmed steps become subtasks, supplies become shopping items, and proposed reminders become scheduled reminders.
8. The user completes items and returns later to finish the task.

The product should measure whether users reach steps 6 through 8, not merely whether they generate text.

## Technical Foundation

### Repository

```text
utaskai/
|-- utaskai-web/        # Next.js website
|-- utaskai-mobile/     # Expo and React Native mobile app
|-- utaskai-api/        # Spring Boot backend
|-- docs/               # Architecture, API, operations, product decisions
|-- .github/            # CI workflows and templates
`-- PROJECT_BRIEF.md
```

Use one repository and separate deployable applications. Do not introduce shared runtime packages between Java and TypeScript; share the API contract through OpenAPI generation.

### Initial Architecture

- Mobile and web clients call a versioned REST API over HTTPS.
- Spring Security owns authentication and authorization. Prefer a proven managed identity provider if speed and secure account recovery outweigh full ownership; otherwise use short-lived access tokens plus rotating refresh tokens.
- PostgreSQL stores users, tasks, subtasks, lists, reminders, AI runs, usage, and entitlements.
- The backend alone calls the OpenAI API and decides model, prompt version, limits, and safety policy.
- A background worker or scheduled job sends due reminders through Expo Push Notifications and retries transient failures.
- Native app stores are the source of truth for purchases; the backend stores normalized entitlements. RevenueCat is a candidate, not yet a committed dependency.

### Initial Data Model

- `users`: identity reference, locale, timezone, consent and deletion state.
- `tasks`: owner, title, notes, status, due time, timezone, timestamps.
- `subtasks`: task, text, order, status, source (`user` or `ai`).
- `lists` and `list_items`: owner/task association, quantity, unit, category, status, source.
- `reminders`: task/subtask association, schedule, recurrence rule, timezone, delivery state.
- `ai_runs`: user, task, action, prompt/model version, status, token/cost metrics, timestamps, user feedback.
- `ai_drafts`: structured result awaiting user confirmation; apply a retention limit.
- `usage_periods`: user, period, successful assists, limit, plan.
- `entitlements`: user, product, source, state, expiration, last verification.

Every user-owned query must be scoped by authenticated user ID. Use database migrations from the first commit.

### AI Contract

Have the backend request structured output instead of free-form prose. A response should support:

- clarifying questions;
- a short summary;
- ordered steps with optional duration;
- supply items with quantities and optional estimated cost ranges;
- proposed reminders;
- assumptions;
- separately labeled safety notes;
- an explicit indication that time and cost are estimates.

Validate the structure on the server, reject unsafe or malformed responses, and never execute suggested actions automatically. Version prompts and record which version produced each saved result. Start with one lower-cost model, add escalation only when measurable quality requires it, and cap input/output size.

## Delivery Plan

### Phase 0: Confirm Product Decisions and Set Up Delivery

**Exit condition:** the team can build, test, and deploy skeleton applications consistently.

- Answer the priority product questions below and record decisions in `docs/decisions`.
- Correct the brief's UTF-8 encoding and preserve its wording.
- Review the approved landing page and inventory reusable visual assets.
- Create the monorepo directories and baseline projects.
- Pin supported Java, Node.js, package-manager, and Expo versions.
- Add formatting, linting, unit-test, secret-scanning, and build checks to CI.
- Define local, test, staging, and production configuration; commit example environment files without secrets.
- Create a simple deployment path for the API/database and marketing website.
- Add a lightweight issue backlog using the phases and acceptance criteria in this document.

### Phase 1: Task-Management Vertical Slice

**Exit condition:** a tester can securely manage their own tasks on a physical iOS or Android device.

- Implement account lifecycle, authorization boundaries, and deletion.
- Build the task schema, migrations, service rules, and REST endpoints.
- Generate a typed mobile API client from OpenAPI.
- Build onboarding, Today, All Tasks, task editor, task detail, and account screens.
- Handle timezone-aware due dates and one-time reminders.
- Add optimistic or offline-safe UI behavior, with clear retry states.
- Add API integration tests proving one user cannot access another user's data.
- Add accessibility labels, dynamic text checks, contrast checks, and reduced-motion support.

### Phase 2: AI-Assisted Completion Vertical Slice

**Exit condition:** a tester can generate, review, edit, save, and act on a useful task plan.

- Implement the structured AI contract and prompt versions.
- Start with three polished actions: break into steps, make a supply list, and estimate time. Add the remaining actions after these meet quality criteria.
- Add clarifying-question support with a short interaction limit.
- Build a draft review screen where individual items can be edited, selected, or rejected.
- Convert confirmed content into subtasks, list items, and proposed reminders transactionally.
- Add regeneration, cancellation, timeout, and partial-failure behavior.
- Enforce server-side quotas and idempotency so retries are not double-counted.
- Add thumbs-up/down plus an optional short reason.
- Create a fixed evaluation set covering cooking, lawn care, cleaning, travel, events, paperwork, vehicle maintenance, and hazardous tasks.
- Test prompt-injection resistance and ensure user text cannot override system safety or output rules.

### Phase 3: Notifications, Measurement, and Operational Readiness

**Exit condition:** reminders are dependable and the team can measure the core product hypothesis.

- Register devices and manage push tokens safely.
- Implement scheduling, cancellation, recurrence, retry, and delivery-status handling.
- Define analytics events and a privacy-conscious consent approach.
- Build a basic internal dashboard or queries for the activation and retention funnel.
- Add error reporting, structured logs, health checks, alerting, database backups, and restore testing.
- Establish data retention and account-deletion jobs, including deletion from AI drafts and logs where applicable.
- Add rate limiting, spam protection, payload limits, and audit events for sensitive account changes.

### Phase 4: Monetization and Public Beta

**Exit condition:** purchases, entitlement restoration, policies, and support flows work in both store sandboxes.

- Finalize what Free and Plus include using observed AI cost and engagement data.
- Decide between direct store integrations and RevenueCat.
- Implement paywall, purchase, restore, entitlement verification, grace periods, expiration, and refunds/revocations.
- Ensure the founding-price promise is technically and operationally supportable before advertising it.
- Connect the landing-page waitlist to durable storage with validation, consent text, deduplication, spam protection, export, and deletion handling.
- Publish privacy, terms, support, and account-deletion pages.
- Run TestFlight and Google Play closed testing with a small group of target users.
- Resolve high-impact usability, safety, privacy, crash, and notification issues before public release.

## Quality and Safety Gates

Each feature is complete only when it has acceptance criteria, appropriate automated tests, analytics where needed, accessible states, and user-safe failure behavior.

Before private beta:

- Authorization tests cover all user-owned resources.
- Account deletion is verified end-to-end.
- AI output cannot be saved without review and confirmation.
- Safety scenarios clearly recommend professional help or utility-location services where appropriate.
- Secrets never ship in either client.
- Core flows are tested on at least one supported iPhone and Android device.

Before public release:

- Crash-free sessions, API error rates, notification reliability, AI latency, and AI cost have explicit launch thresholds.
- Backup restoration and incident-response steps have been rehearsed.
- Store purchase and restore flows pass sandbox testing.
- Privacy and data-safety declarations match actual data collection.
- A human can respond to support and account-deletion requests.

## Product Measurement

Use a small event vocabulary and attach stable IDs, not raw task text.

- `account_created`
- `task_created`
- `ai_action_started`
- `ai_draft_generated`
- `ai_draft_saved`
- `generated_item_completed`
- `reminder_created`
- `task_completed`
- `subscription_started`

Primary funnel:

```text
Account created
  -> first real task created
  -> AI draft generated
  -> generated content saved
  -> generated item or task completed
  -> returns in a later week
  -> starts a paid subscription
```

Suggested beta metrics:

- Activation: percentage of new users who create a task and save generated content.
- Utility: percentage of saved AI-generated items later completed.
- Repeat value: percentage of activated users who use AI again on a different day.
- Retention: week-one and week-four return rates.
- Quality: save rate, regeneration rate, and positive/negative feedback by AI action.
- Economics: AI cost per activated free user, active paid user, and completed task.
- Reliability: crash-free sessions, API success rate, AI success rate, and reminder delivery rate.

Set numeric go/no-go thresholds after the first small usability cohort establishes a realistic baseline; avoid inventing targets without usage evidence.

## Recommended First Backlog

Complete these in order unless a dependency requires otherwise:

1. Build and check `utaskai-web` using the approved landing-page files.
2. Connect the waitlist after its storage and email requirements are confirmed.
3. Finish the website's privacy, terms, support, and account-deletion pages.
4. Resolve the remaining product questions and write short decision records.
5. Fix the brief's character encoding.
6. Set up the local database, automated checks, and test environment.
7. Define the OpenAPI account/task contract and PostgreSQL migrations.
8. Build authentication and task management from start to finish.
9. Build Today, All Tasks, task editor, and task detail on physical devices.
10. Add reminders and AI help in the order described above.
11. Conduct a private beta before committing to payment infrastructure and public launch work.

## Questions Requiring Decisions

### Priority: Answer Before Scaffolding or Authentication Work

1. Is there already a preferred hosting provider and monthly infrastructure budget for the API, PostgreSQL, and web app?
2. Should email/password authentication be built in Spring Security, or may the project use a managed identity provider? If managed identity is acceptable, is there a preferred provider?
3. Should the first release be US-only and English-only, including USD estimates and US-specific safety guidance?
4. Who owns the current landing-page source, brand assets, domain/DNS access, and production accounts?

### Priority: Answer Before AI Implementation

5. May task content be sent to OpenAI under the intended privacy policy, and how long should prompts and generated drafts be retained?
6. Should AI assist limits count only successful generations, or every request that incurs model cost? Does regeneration consume another assist?
7. Which three task categories should receive the most quality testing in the first beta?
8. Should "Ask a question" remain task-scoped with a short history, or become an open-ended chat? The recommendation is task-scoped for the MVP.

### Priority: Answer Before Beta and Monetization

9. Is the private beta expected on both iOS and Android simultaneously, or should one platform lead?
10. Is RevenueCat acceptable, or is direct Apple/Google subscription integration preferred?
11. What qualifies a user for the founding price, and how long must that price be preserved after cancellation, failed payment, or plan changes?
12. Who will handle privacy/legal review, customer support, safety escalations, and store-account ownership?

## Immediate Next Milestone

After the first four priority questions are answered, begin Phase 0 and target one demonstrable vertical slice: create an account, create a task, view it on Today, edit it, complete it, and delete the account. That slice will validate the repository, authentication, database, API contract, mobile navigation, design system, CI, and deployment path before AI complexity is introduced.
