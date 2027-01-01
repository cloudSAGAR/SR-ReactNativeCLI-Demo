# U01 — 10 AI safety rules

## Learning source

First session: [Foundations of AI-Assisted Software Engineering](https://notebooklm.link.google/53V7l2mdO14p), shared NotebookLM report. The rules below are an original summary and application to this React Native project.

## Rules and practical examples

1. **Know the fundamentals.** Understand React state and component behavior before accepting generated changes. Explain how App.tsx selects a tab. Avoid accepting a suggestion you cannot explain.
2. **Own the final decision.** The developer remains responsible for merged code. Read the proposed change to SearchScreen and verify its behavior. Avoid treating AI approval as human review.
3. **Provide relevant context.** Include the relevant component and its intended behavior when asking for help. Avoid assuming the assistant remembers a previous session.
4. **Keep sessions focused.** Work on one small, testable change at a time. Plan the AI Training card separately from unrelated screen changes. Avoid bundling many unrelated features into one prompt.
5. **Write precise prompts.** State the file, objective, constraints and expected output. Ask for clarification when requirements are unclear. Avoid vague requests such as “fix the app.”
6. **Protect private information.** Use fictional search examples when discussing behavior. Avoid sharing personal records or private project material with unapproved services.
7. **Verify generated claims.** Check referenced files and behavior against the repository. If a response claims the slider is interactive, inspect AdvancedScreen first. Avoid relying on confident wording.
8. **Test accepted changes.** Run relevant tests and inspect actual results. For a proposed tab change, verify initial selection and switching. Avoid reporting an unrun test as passed.
9. **Control execution.** Review the plan and ask for approval before consequential edits or commits. Use a read-only planning step when exploring unfamiliar code. Avoid granting unrestricted autonomy.
10. **Keep durable records.** Maintain project guidance and record decisions and test outcomes. Update CLAUDE.md when project conventions change. Avoid relying on chat history as the only record.

## Practice exercise

Choose one rule. Explain how it applies to the existing Search screen, write a focused prompt, and compare the suggested answer with the actual source. Record your decision and the evidence you used.

Example prompt

> Explain how SearchScreen.tsx filters by name, category and color. Describe the empty state. Do not edit files. Identify any assumptions.

Illustrative expected output

> The screen filters the static list using case-insensitive substring matching. When no items match, it shows “No items found” and a suggestion to try another term.

This example is a source-based teaching illustration. The learner's own exercise and evaluation are pending.

## Review status

Learning notes drafted from the first session. Learner review and exercise completion are pending.
