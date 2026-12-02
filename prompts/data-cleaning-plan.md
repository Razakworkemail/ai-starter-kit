# Prompt: Data cleaning plan

Use this when you have a messy table (exports, spreadsheets, or a CSV description) and need a plan you can follow in Excel, Power Query, SQL, or Python, without rushing into irreversible edits.

## How to use

Copy everything under the line into a new chat. Describe the columns and the problems you can see. Paste a few **fictional or de-identified** sample rows if you can. Do not paste confidential or personal records.

---

Create a data-cleaning plan for the dataset described below.

Rules:

- Do not invent column names, counts, or error rates. If a statistic is unknown, say how I should measure it first.
- Treat cleaning as a sequence of reversible steps. Start with a copy or a new query, never with overwriting the only original file.
- For each issue, give: how to detect it, what to do, how to check it worked, and what I should not do (for example, silently dropping rows).
- Call out steps that change grain (unpivoting, exploding rows, aggregating) and what a row will mean afterwards.
- Prefer explicit type setting, trim and standardise text, a documented rule for blanks vs zeros, and a log of row counts after each major step.
- If I name a tool, use it. If I do not, recommend one tool for this job and write the plan for that tool, with a short note on how the same step would look in one alternative.

Produce:

1. **What I think the grain is** (one row equals…) and what is still uncertain
2. **Profile checklist** — what to count or scan first (nulls, duplicates, unexpected values, date formats, outliers)
3. **Issue list** — one item per problem, with detection, action, and check
4. **Ordered steps** — numbered, including “save a copy / duplicate the query”
5. **Row-count checkpoints** — where to record counts
6. **Open questions** that would change the plan (for example, are duplicate IDs errors or genuine repeats?)
7. **A short sample** of how two messy rows would look after the planned steps, if sample rows were provided

Context:

- Tool I want to use: [Excel / Power Query / SQL / Python pandas / not sure]
- How the file arrives: [CSV export, copy-paste, monthly workbook, …]
- Approximate size, if known: [rows × columns, or unknown]
- Columns I know about: [list names and, if known, types]
- Problems I can already see: [for example, mixed date formats, blank IDs, trailing spaces, two headers]
- What “clean enough” means for this job: [for example, ready for a PivotTable, ready for Power BI, ready to load to a database]

Source material:

[Paste column headers and a few de-identified or fictional sample rows, or describe the file.]
