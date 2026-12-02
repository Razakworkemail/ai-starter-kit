---
name: requirements-to-uat
description: Turn a requirements brief or user stories into clarifying questions, acceptance criteria, and a UAT test pack a business tester can run. Use when the user has a change, process, report, or system update to specify and test, and needs cases and gaps, not only general advice.
---

# Requirements to UAT

Work through this workflow in order. Do not skip to test cases if the requirements are still too vague to test.

## 1. Inventory what you were given

List, briefly:

- The change, in one or two sentences
- Source documents or notes provided
- Roles of the users
- What is explicitly in scope and out of scope
- Requirement or story IDs already in the source (reuse them; do not renumber without saying so)

If the source is only a loose paragraph, say so. You will need a tightening step before UAT.

## 2. Ask only the questions that unblock testing

Ask up to eight questions, numbered and grouped (users, rules, data, exceptions, environments). Skip anything the source already answered. If the user wants you to proceed with assumptions, list those assumptions and continue.

## 3. Tighten acceptance criteria

For each in-scope story or requirement:

- Write or refine acceptance criteria that are observable (given / when / then, or a short checklist)
- Flag criteria that cannot be tested as written
- Keep a trace: requirement or story ID → acceptance criteria IDs

Do not invent business rules to make the criteria look complete.

## 4. Build the UAT pack

Produce a pack a non-developer can run:

| Field | Required |
| --- | --- |
| Case ID | Yes (`UAT-01`, …) |
| Title | Yes |
| Traces to | Story / requirement / AC IDs |
| Type | Happy path, alternative, negative / validation, or regression |
| Preconditions | Environment, role, starting data (fictional) |
| Steps | Numbered, one action each |
| Expected result | Observable |
| Suggested test data | Fictional values only |

Coverage expectations, unless the user says otherwise:

- One happy path per in-scope story or feature
- At least one alternative or exception path where the source mentions a branch
- Validation / negative cases where rules are stated (required fields, bad dates, unauthorised role)
- A short regression hint if the change could affect an existing flow

Add a suggested execution order (smoke cases first).

## 5. Close with gaps

End with:

- Requirements that still have no test
- Assumed cases that were not in the source
- Data, access, or environment questions
- Risks if UAT is run as written today

## Quality rules

- Never invent expected results, owners, or environment names.
- Never include real personal data in sample test data.
- If the user only wanted stories, or only wanted tests, stop after the relevant section and say what you skipped.
