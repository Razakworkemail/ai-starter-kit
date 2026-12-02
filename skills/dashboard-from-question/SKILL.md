---
name: dashboard-from-question
description: Turn a business question into metrics, a simple model sketch, a page layout, and a critique of that design. Use when the user wants a Power BI, Excel, or similar dashboard and has a decision or question to answer, not only a list of charts they already picked.
---

# Dashboard from a business question

Design from the question outward. Do not start by listing fashionable visuals.

## 1. Lock the question

Restate, and confirm with the user if any of this is missing:

- The decision or question the page must support
- The audience and what they can already see today
- The grain (one row or one number equals… daily, weekly, by site, by product)
- The time window and whether comparisons are needed (previous period, target, peer)
- What “good” or “bad” looks like, if a target exists. If it does not, do not invent one.

If there are several questions, say whether they belong on one page or several.

## 2. Propose measures and definitions

For each metric:

- Name and business definition (the words a stakeholder would use)
- Numerator / denominator, or the rule for a count
- Grain and filters that should apply by default
- A note on the likely source field, using `[placeholders]` if the real names are unknown
- Known pitfalls (double counting, leaked filters, a date that is “opened on” vs “closed on”)

Keep the first page to a small set of metrics that answer the question. Put nice-to-haves in a “later” list.

## 3. Sketch the model

Provide a short model note, not a full enterprise model:

- Likely fact table and its grain
- Dimensions (date, location, category, status, and so on)
- Relationships in one direction, unless there is a reason for otherwise
- Whether a proper date table is required (it almost always is for time comparisons)

If the user’s real model is already described, respect it and only suggest changes that the question requires.

## 4. Propose the page

For a first version, specify:

- Default filters and the default date range
- KPI cards or headline numbers, each with a comparison
- The main visual for the main question (and why that visual, in one sentence)
- Supporting visuals or a detail table
- What a click or a slicer should do
- Titles that state a claim or a question, and units on every number

Call out accessibility: readable contrast, labels rather than colour alone, a table alternative for dense charts.

## 5. Pre-critique the design

Review your own proposal before you stop:

- What could a rushed reader misread?
- What depends on a definition that is still unconfirmed?
- What would you cut if the page had to be simpler?

## Quality rules

- Do not invent data sources, row counts, or refresh schedules.
- Do not prescribe a tool-specific click path unless the user named the tool (Power BI, Excel, Tableau, and so on). When they do, you may add implementation notes (for example, a DAX sketch for a measure).
- If the question cannot be answered with the data they described, say so and stop at the gap.
