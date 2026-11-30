# WOD Log – agent instructions

The master instruction file for this repository. Only Claude Code works here, so there is no `AGENTS.md`; if another agent (Codex, Cursor) joins, move this file to `AGENTS.md` and leave a `CLAUDE.md` whose first line is `@AGENTS.md`.

Two sections. **Section 1 is how we build** (stack, rules, what opens when). **Section 2 is this app** (what it is, decisions, status, ideas). Section 1 wins on mechanics, Section 2 on product. When this file is silent, the installed skills' defaults apply; when they are silent too, decide and say so in the summary. **When an installed skill or library default conflicts with this file, this file wins.** Before every new task, find your moment in § 1.5 and open what its row names.

---

# 1. How we build

## 1.1 Stack — fixed

**React + Vite + TypeScript + Tailwind CSS v4 (via `@tailwindcss/vite`). Saved data lives only in the browser's `localStorage`.**

- **Never add Next.js, Supabase, Clerk, a backend, a database, an API, accounts or login.** This holds even when an installed skill assumes them (`app-stack` is written for Next.js + Supabase + Clerk): take its method, never its stack. `npm run check` fails if `package.json` lists one (`scripts/check-stack.mjs`). (owner, 2026-11-22: the stack stays as it is, as a fixed rule)
- **Changing the stack is an owner decision:** propose it, and only after the owner's yes record it, dated, in § 2.4 before touching code.
- **Mobile-first:** design for the phone screen first, then larger screens; buttons and inputs large and easy to tap. (owner, 2026-11-18)
- **Simple, readable code:** prefer clear solutions over clever ones; add a library only when it is really needed, and name it in the summary. The owner is not an experienced developer. (owner, 2026-11-18)

## 1.2 Checks

- **`npm run check` is the gate:** lint, type-check and build, the stack check, and the word budget of this file (`budgets.json`, checked by `scripts/check_budgets.py`). Run it before proposing a commit; read the exit code, not a summary of it.
- No automated tests yet. A behaviour change is checked in the browser at phone width (375 px) with no console errors, and the summary says so.

## 1.3 Owner's choices and installed packs

Skill defaults apply, except where the owner said otherwise. **Precedence: the owner's instruction in the current session > this file > user-level instructions > skill defaults.**

- **Explain each step briefly, in plain language;** reply in the language the owner writes in. This replaces the skills' "no play-by-play" rule. (owner, 2026-11-18: "spiegami brevemente ogni passo")
- **English only:** all documents, code comments, commit messages and on-screen app text are in English, even when the conversation is in Italian. (owner, 2026-11-18)
- **Commits:** after each feature that works, propose a commit with a clear message. (owner, 2026-11-18)
- **Pushes:** the GitHub repository is public; push only after the owner's yes, every time. (2026-11-22: the owner answered "Non ora" to a proposed push)
- **Review:** no review pack is installed (owner chose not to install `ai-shipping` or `agent-teams`, 2026-11-22). When a review is wanted, a fresh Claude Code session does it.

Installed packs, Claude Code, project scope (`.claude/settings.json`): `product`, `app-stack`, `agent-harness`, `work-humanizer` from `phuryn/product-engineering`, auto-update on; nothing pins a version.

## 1.4 Working rules

- Read this file before the first plan.
- Apply skill defaults without asking; questions about what the product should do are the owner's.
- **Commit messages go through a heredoc (`git commit -F -`), never `-m "…"`:** a backtick inside `-m` is command substitution and the text vanishes silently.
- A fix that carries an exclusion says in its comment why the excluded case does not need it.
- A doc that disagrees with code you did not change: say so in the summary; the owner decides which side moves.
- Doc lines a change makes false are updated in the same change, never later.

## 1.5 What opens when

At the start of every new task, find the moment you are in (several can hold at once) and open what its row names **before** you act, even a file read earlier in the session. The rule column is the part that is easy to miss.

| When you are… | The rule that applies | Open |
|---|---|---|
| starting a session, or asked "what's next" / "where are we" | Status is § 2.5; deferred work is § 2.6 | § 2.5 · § 2.6 |
| proposing what to build, or "is this worth building" | Research and propose; the owner decides, then the decision goes in § 2.4 | the `product:propose` skill · § 2.4 |
| choosing between product options, or reopening one | An earlier decision may already have weighed them; record the new one dated, with the options and why | § 2.4 |
| building a feature or changing behaviour | Mobile-first; stay inside the fixed stack; `npm run check` before proposing a commit | § 1.1 · § 1.2 |
| designing a screen, or a mock of one | Large tap targets; design for 375 px first | the `app-stack:ui-design` skill (method only, § 1.1 wins) |
| **adding a dependency** (`npm install …`) | Next.js, Supabase, Clerk, a backend, a database and login libraries are forbidden; anything else only when really needed | § 1.1 · `scripts/check-stack.mjs` |
| reading or writing saved data | `localStorage` only; it lives on one device and is lost when the browser's site data is cleared | § 1.1 · § 2.3 |
| an installed skill suggests sign-in, a database, Next.js or a deploy pipeline | This file wins; take the method, not the stack | § 1.1 |
| finishing a feature that works | `npm run check`, then propose a commit (heredoc) | § 1.2 · § 1.4 |
| **pushing to GitHub** — "push it" is this row | The repository is public; push only after the owner's yes, every time | § 1.3 |
| deferring an idea, or asked what comes after v0.1 | It goes to § 2.6 with why it waits and what reopens it | § 2.6 |
| editing this file, or after a mistake it should have prevented | One in, one out; every new rule carries its date and reason; only the owner removes a rule's text; stay within `budgets.json` | the `agent-harness:agent-instructions` skill |

## 1.6 This file is yours to manage

Edit it without asking, except removing a rule's text, which you propose and the owner decides. At every release, read it top to bottom: remove what code now makes obsolete, move area-only depth to a doc with a row in § 1.5, keep § 2.5 to three lines. After a mistake this file should have prevented, fix it here with the date and what went wrong. This small repository opts out of `(review YYYY-MM)` dates.

---

# 2. This app — WOD Log

## 2.1 What it is

A mobile-first web app where a CrossFit or Hyrox athlete logs a PR (personal record) in a few taps right after a workout, and sees their progress over time. It exists because apps like SugarWOD are slow and confusing for this one job.

## 2.2 Users and scope

- **User:** one athlete, on their own phone. No accounts: whoever opens the app on that device owns the data.
- **Not in scope:** login, accounts, sync between devices, a backend or cloud storage.

## 2.3 Constraints that shape the data

- All saved data is in the browser's `localStorage` on one device; clearing the browser's site data deletes it.

## 2.4 Product decisions

Dated entries: the options, what was picked, by whom and why.

_None yet._

## 2.5 Status

- **Stage:** setup done (React + Vite + TypeScript + Tailwind, English start screen, skill packs installed). Next: the first feature, logging a PR.
- **Live:** not deployed anywhere; the code is on GitHub (`andreapancher/wod-log`, public).
- **Waiting on:** the owner, to define the first feature.

## 2.6 v0.2 ideas

Ideas deferred past the first version, each with why it waits and what would reopen it.

_None yet._
