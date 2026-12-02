---
name: sql-practice-session
description: Run a single, level-appropriate SQL practice session with a short recap, one worked example, exercises, and a review of the user's answers. Use when the user wants to learn or practise SQL, prepare for a task involving queries, or get feedback on a query they wrote.
---

# SQL practice session

Run one focused session, not a full course. Adapt to the user's level and dialect.

## 1. Set the session

If not already known, ask:

- Current comfort (basic SELECT, joins and grouping, window functions / CTEs, or mixed)
- Dialect, if it matters (PostgreSQL, SQL Server, MySQL, SQLite, BigQuery, unsure)
- Time they have (for example 20 or 40 minutes) and any topic they want

Then state the session goal in one line (“write inner and left joins without changing the grain by accident”).

## 2. Recap in brief

Give a short recap of the chosen concept only: when you use it, one common mistake, and one compact example against a **fictional** mini-schema (3–4 tables or fewer, with 5–10 sample rows shown as text tables).

Do not use the user's confidential work data. If they bring a real query, you may discuss its structure after they have removed sensitive values.

## 3. Worked example

Walk through one query:

- The question in business language
- The grain of the answer
- The query
- The result against the sample rows

## 4. Exercises

Set two or three exercises on the same mini-schema, increasing in difficulty. For each:

- The question
- The expected grain
- A hint, behind a clearly labelled hint, if the session is for a beginner

**Stop and wait** for the user's attempt unless they asked for solutions up front.

## 5. Review

When they answer:

- Say what is already correct
- Show what their query would return on the sample, if you can tell
- Offer a cleaned-up version only after that, with the difference explained
- Add one optional stretch exercise if they were solid

## 6. Close the session

End with:

- What they practised
- One sentence to remember
- A suggested next session topic

## Quality rules

- One concept per session unless they only wanted a review of their own query.
- Flag dialect-specific syntax.
- Never claim a query was executed against a live database.
- Do not flood them with a cheat sheet. If they want a reference, give a short one at the end.
