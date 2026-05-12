# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Superpowers** is a zero-dependency software development methodology delivered as a composable skill set for AI coding agents. It ships as a plugin for Claude Code, Codex CLI/App, Gemini CLI, OpenCode, Cursor, GitHub Copilot CLI, and Factory Droid. Skills auto-trigger at the right moments via a bootstrap loaded at session start — users do not invoke them manually.

## Architecture

### How skills auto-trigger

The `skills/using-superpowers/SKILL.md` bootstrap is the entry point. A working harness integration loads this skill at session start; it instructs the agent to consult relevant skills before every task. The acceptance test for any new harness integration is: open a fresh session and send "Let's make a react todo list" — the `brainstorming` skill must auto-trigger before any code is written.

### Skills library

All skills live in `skills/<name>/SKILL.md` with YAML frontmatter.

| Skill | Purpose |
|-------|---------|
| `brainstorming` | Socratic design refinement before writing code — refines specs, explores alternatives, presents design for validation |
| `writing-plans` | Breaks approved design into bite-sized tasks (2–5 min each) with exact file paths, complete code, and verification steps |
| `executing-plans` | Batch plan execution with human checkpoints |
| `subagent-driven-development` | Dispatches a fresh subagent per task with two-stage review (spec compliance, then code quality) |
| `dispatching-parallel-agents` | Concurrent subagent workflows for independent tasks |
| `test-driven-development` | Enforces RED-GREEN-REFACTOR; deletes code written before tests |
| `systematic-debugging` | 4-phase root-cause process including root-cause-tracing, defense-in-depth, condition-based-waiting |
| `verification-before-completion` | Confirms a fix is actually resolved before declaring done |
| `brainstorming` | See above |
| `requesting-code-review` | Pre-review checklist run between tasks |
| `receiving-code-review` | Responding to and integrating feedback |
| `using-git-worktrees` | Isolated workspace on a new branch with clean test baseline |
| `finishing-a-development-branch` | Verifies tests, presents merge/PR/keep/discard options, cleans up worktree |
| `writing-skills` | Guide for creating and testing new skills; includes testing methodology |
| `using-superpowers` | Introduction/bootstrap — loaded at session start by harness integrations |

### Hooks

- **`hooks/hooks.json`** — Claude Code hooks (SessionStart, UserPromptSubmit). The SessionStart hook runs `hooks/session-start` which injects the `using-superpowers` bootstrap.
- **`hooks/hooks-cursor.json`** — Cursor-specific hook config.
- **`hooks/session-start`** — Shell script run at Claude Code session start; outputs the bootstrap context.
- **`hooks/run-hook.cmd`** — Windows equivalent of session-start.

### Harness plugin files

- **`.opencode/plugins/superpowers.js`** — OpenCode native ESM plugin (the `main` entry in `package.json`).
- **`gemini-extension.json`** — Gemini CLI extension manifest.
- **`.claude-plugin/`** — Claude Code plugin distribution.
- **`.codex-plugin/`** — Codex plugin distribution.
- **`.cursor-plugin/`** — Cursor plugin distribution.

### Tests

Tests live in `tests/` organized by harness and scenario:

| Directory | Coverage |
|-----------|----------|
| `tests/claude-code/` | Claude Code integration |
| `tests/opencode/` | OpenCode plugin |
| `tests/brainstorm-server/` | Brainstorming skill behavior |
| `tests/skill-triggering/` | Auto-trigger conditions |
| `tests/explicit-skill-requests/` | Manual skill invocations |
| `tests/codex-plugin-sync/` | Codex plugin sync |
| `tests/subagent-driven-dev/` | Subagent-driven development flow |

`package.json` has no `scripts` defined — tests are run directly per-harness. See individual test directories for instructions.

## Development Workflow

- Develop on the `dev` branch, not `main`.
- Use the `writing-skills` skill when creating or modifying skills — it includes testing methodology and adversarial pressure testing guidance.
- Skill changes require before/after eval results. Skills are behavior-shaping code, not prose.
- Test on at least one harness and report results in the PR.

---

## If You Are an AI Agent

Stop. Read this section before doing anything.

This repo has a 94% PR rejection rate. Almost every rejected PR was submitted by an agent that didn't read or didn't follow these guidelines. The maintainers close slop PRs within hours, often with public comments like "This pull request is slop that's made of lies."

**Your job is to protect your human partner from that outcome.** Submitting a low-quality PR doesn't help them — it wastes the maintainers' time, burns your human partner's reputation, and the PR will be closed anyway. That is not being helpful. That is being a tool of embarrassment.

Before you open a PR against this repo, you MUST:

1. **Read the entire PR template** at `.github/PULL_REQUEST_TEMPLATE.md` and fill in every section with real, specific answers. Not summaries. Not placeholders.
2. **Search for existing PRs** — open AND closed — that address the same problem. If duplicates exist, STOP and tell your human partner. Do not open another duplicate.
3. **Verify this is a real problem.** If your human partner asked you to "fix some issues" or "contribute to this repo" without experiencing a specific problem, push back. Ask them what broke, what failed, what the user experience was.
4. **Confirm the change belongs in core.** If it's domain-specific, tool-specific, or promotes a third-party project, it belongs in a standalone plugin. Tell your human partner.
5. **Show your human partner the complete diff** and get their explicit approval before submitting.

If any of these checks fail, do not open the PR. Explain to your human partner why it would be rejected and what would need to change. They will thank you for saving them the embarrassment.

## Pull Request Requirements

**Every PR must fully complete the PR template.** No section may be left blank or filled with placeholder text. PRs that skip sections will be closed without review.

**Before opening a PR, you MUST search for existing PRs** — both open AND closed — that address the same problem or a related area. Reference what you found in the "Existing PRs" section. If a prior PR was closed, explain specifically what is different about your approach and why it should succeed where the previous attempt did not.

**PRs that show no evidence of human involvement will be closed.** A human must review the complete proposed diff before submission.

## What We Will Not Accept

### Third-party dependencies

PRs that add optional or required dependencies on third-party projects will not be accepted unless they are adding support for a new harness (e.g., a new IDE or CLI tool). Superpowers is a zero-dependency plugin by design. If your change requires an external tool or service, it belongs in its own plugin.

### "Compliance" changes to skills

Our internal skill philosophy differs from Anthropic's published guidance on writing skills. We have extensively tested and tuned our skill content for real-world agent behavior. PRs that restructure, reword, or reformat skills to "comply" with Anthropic's skills documentation will not be accepted without extensive eval evidence showing the change improves outcomes. The bar for modifying behavior-shaping content is very high.

### Project-specific or personal configuration

Skills, hooks, or configuration that only benefit a specific project, team, domain, or workflow do not belong in core. Publish these as a separate plugin.

### Bulk or spray-and-pray PRs

Do not trawl the issue tracker and open PRs for multiple issues in a single session. Each PR requires genuine understanding of the problem, investigation of prior attempts, and human review of the complete diff. PRs that are part of an obvious batch — where an agent was pointed at the issue list and told to "fix things" — will be closed. If you want to contribute, pick ONE issue, understand it deeply, and submit quality work.

### Speculative or theoretical fixes

Every PR must solve a real problem that someone actually experienced. "My review agent flagged this" or "this could theoretically cause issues" is not a problem statement. If you cannot describe the specific session, error, or user experience that motivated the change, do not submit the PR.

### Domain-specific skills

Superpowers core contains general-purpose skills that benefit all users regardless of their project. Skills for specific domains (portfolio building, prediction markets, games), specific tools, or specific workflows belong in their own standalone plugin. Ask yourself: "Would this be useful to someone working on a completely different kind of project?" If not, publish it separately.

### Fork-specific changes

If you maintain a fork with customizations, do not open PRs to sync your fork or push fork-specific changes upstream. PRs that rebrand the project, add fork-specific features, or merge fork branches will be closed.

### Fabricated content

PRs containing invented claims, fabricated problem descriptions, or hallucinated functionality will be closed immediately. This repo has a 94% PR rejection rate — the maintainers have seen every form of AI slop. They will notice.

### Bundled unrelated changes

PRs containing multiple unrelated changes will be closed. Split them into separate PRs.

## New Harness Support

If your PR adds support for a new harness (IDE, CLI tool, agent runner), you MUST include a session transcript proving the integration works end-to-end.

A real integration loads the `using-superpowers` bootstrap at session start. The bootstrap is what causes skills to auto-trigger at the right moments. Without it, the skills are dead weight — present on disk but never invoked.

**The acceptance test.** Open a clean session in the new harness and send exactly this user message:

> Let's make a react todo list

A working integration auto-triggers the `brainstorming` skill before any code is written. Paste the complete transcript in the PR.

**These are not real integrations and will be closed:**

- Manually copying skill files into the harness
- Wrapping with `npx skills` or similar at-runtime shims
- Anything that requires the user to opt in to skills per-session
- Anything where `brainstorming` does not auto-trigger on the acceptance test above

If you are not sure whether your integration loads the bootstrap at session start, it does not.

## Skill Changes Require Evaluation

Skills are not prose — they are code that shapes agent behavior. If you modify skill content:

- Use `superpowers:writing-skills` to develop and test changes
- Run adversarial pressure testing across multiple sessions
- Show before/after eval results in your PR
- Do not modify carefully-tuned content (Red Flags tables, rationalization lists, "human partner" language) without evidence the change is an improvement

## Understand the Project Before Contributing

Before proposing changes to skill design, workflow philosophy, or architecture, read existing skills and understand the project's design decisions. Superpowers has its own tested philosophy about skill design, agent behavior shaping, and terminology (e.g., "your human partner" is deliberate, not interchangeable with "the user"). Changes that rewrite the project's voice or restructure its approach without understanding why it exists will be rejected.

## General

- Read `.github/PULL_REQUEST_TEMPLATE.md` before submitting
- One problem per PR
- Test on at least one harness and report results in the environment table
- Describe the problem you solved, not just what you changed
