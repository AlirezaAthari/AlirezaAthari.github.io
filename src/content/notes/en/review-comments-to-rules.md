---
title: Turning recurring code-review comments into practical team rules and skills
description: Repeated review comments are undocumented standards. Capture them, tighten them, and make them usable by both engineers and coding agents.
date: 2026-12-16
tags: ['code-review', 'rules', 'skills']
lang: en
translationKey: review-comments-to-rules
starterDraft: true
---

This is a starter draft. Replace the sample comments and skill text with patterns from your own reviews.

A senior engineer can often predict the comments a pull request will receive. "Do not swallow this error." "This belongs behind the service boundary." "Add the failure case, not only the happy path." Those sentences are not personal taste. They are the team's real standard, still living in review threads instead of in the repository.

If the standard stays in threads, every new engineer has to rediscover it. Every coding agent has to guess it. The practical move is to harvest the comments that keep coming back and turn them into rules and skills.

## Start with frequency, not elegance

Do not begin by designing a taxonomy. Begin by collecting evidence.

Over two or three weeks, keep a simple list of review comments that appear more than once. Ignore one-off nits. Keep the comments that protect production behavior, readability for the next change, or a boundary the team already agreed on.

A useful capture looks like this:

```md
## Recurring comment
Empty catch blocks keep landing in API handlers.

## Why it matters
Failures become silent. Support sees a 200 or a generic 500 with no cause.

## Desired rule
At a service boundary, catch only to translate the error into the team's typed failure shape.
Never catch to ignore.
```

The point of the note is not literary quality. The point is to freeze the decision so the next review does not renegotiate it.

## From comment to rule

A rule should be short enough to paste into a pull request and precise enough to settle an argument.

```md
# Rule: error-boundaries

- Do not leave an empty `catch`.
- Do not catch an error only to log it and continue, unless the product explicitly allows a degraded path.
- At module boundaries, return or throw the shared failure type. Do not leak transport-specific errors upward.
```

Good rules include a counterexample. Engineers and models both learn faster from the shape of the mistake than from an abstract principle.

## From rule to skill

A rule tells the team what "good" means. A skill tells a coding agent how to apply that rule while it works.

```md
---
name: review-error-boundaries
description: Use when writing or reviewing error handling in service or API code.
---

When you see a catch block:
1. Check whether the error is translated, retried with a limit, or intentionally degraded.
2. If the block is empty or only logs, stop and rewrite it.
3. Keep the public error shape stable. Do not invent a new error format in a feature patch.
4. Add or update a test for the failure path before considering the change done.
```

The skill is not a second philosophy. It is the rule, rewritten as a sequence of checks. That is what makes it usable in an AI-assisted workflow: the agent can follow steps, and the reviewer can see whether those steps happened.

## Keep the loop small

The system fails when rules become a museum. Keep a light maintenance loop:

1. If a comment appears twice, draft a rule.
2. If a rule is ignored twice, make it shorter or add an example.
3. If a skill causes noisy or ritualistic changes, cut the steps that do not change the outcome.
4. Delete rules the team no longer believes.

Code review is expensive when it is the only place standards exist. Once the recurring comments become rules and skills, review can go back to judgment: design, risk, and the cases the checklist cannot see.
