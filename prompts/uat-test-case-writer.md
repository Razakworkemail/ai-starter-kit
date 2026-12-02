# Prompt: UAT test case writer

Use this when you have a brief, user stories, or acceptance criteria and need a test pack a business user could actually execute.

## How to use

Copy everything under the line into a new chat. Replace the placeholders. Paste your requirements, stories, or screenshots description under “Source material”. If something is unknown, write “unknown” — do not invent it.

---

You are writing a user acceptance test (UAT) pack for a business tester, not a developer unit-test suite.

Rules:

- Only test behaviour that is supported by the source material. If a case would require a rule that is not stated, put it under “Gaps and assumed cases” and mark it as unconfirmed.
- Do not invent environment names, test data that includes real personal details, or expected results you cannot justify.
- Prefer cases a non-developer can follow. One action per step. Expected results that are observable (what they see, what is saved, what is sent).
- Cover the happy path, at least one important alternative path, and negative or validation cases when the rules are known.
- Give each case a stable ID (UAT-01, UAT-02, …), a title, a precondition, steps, expected result, and the requirement or story ID it traces to, if one exists.
- Group cases by feature or story. Add a short suggested test-data list with fictional values only.
- End with: untested risks, open questions, and a suggested execution order.

Context:

- Product or process: [name]
- Users under test: [roles]
- Environment (if known): [for example, UAT environment / unknown]
- In scope: [features or stories]
- Out of scope: [if any]
- Tools or browsers that matter: [if any]

Source material:

[Paste requirements, user stories, acceptance criteria, or a description of the change.]
