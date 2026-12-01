# Five Codex Tasks

This guide describes a safe, repeatable way to use Codex when taking on an unfamiliar application and delivering a reviewed fix.

## CP1 — Explain: Take over an app nobody documented

Ask Codex to inspect the repository and explain how the application works before changing anything. Identify the main entry points, important modules, data flow, and how to run the app and its tests. Confirm the explanation against the code rather than treating guesses as facts.

**Deliverable:** a concise orientation to the app, its important files, and its development commands.

## CP2 — Diagram: Pin its behaviour with tests before you touch it

Trace the relevant user or data flow. Capture the current behaviour in a simple diagram and add characterization tests for the important existing outcomes. Run those tests before making changes so the baseline is clear.

**Deliverable:** a behaviour map and passing baseline tests that make unintended changes easier to catch.

## CP3 — Test: Reproduce a real ticket and fix it safely

Turn a real issue into a concrete reproduction. Add a focused test that demonstrates the problem, verify that it fails for the expected reason, then make the smallest suitable fix. Re-run the focused test and relevant broader checks.

**Deliverable:** a regression test, a targeted fix, and evidence that the regression is resolved.

## CP4 — Fix: Review, then open a pull request

Review the complete diff for correctness, unintended changes, and missing tests or documentation. Run the available checks and summarize what changed, why, and any remaining limitations. Open a pull request with that summary and link the relevant issue when applicable.

**Deliverable:** a reviewed change and a pull request ready for feedback.

## CP5 — Pull request: Leave with a PR link and five screenshots

Finish by sharing the pull request link and five useful screenshots that make the work easy to verify. A practical set is: the app or flow before the change, the behaviour diagram, the failing regression test, the passing test after the fix, and the pull request summary. Avoid screenshots that expose secrets or unrelated personal data.

**Deliverable:** the PR URL and five screenshots showing the problem, approach, verification, and final review.

## Working principles

- Inspect first; do not assume undocumented behaviour.
- Prefer focused tests and minimal changes.
- Verify every claim against the repository and test output.
- Keep the final explanation and PR description clear about what was checked.
