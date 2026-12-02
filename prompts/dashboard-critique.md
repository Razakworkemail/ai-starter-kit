# Prompt: Dashboard critique

Use this when you have a dashboard (Power BI, Excel, Tableau, or a web chart page) and want a critique that is honest about what the visuals claim, not only how they look.

## How to use

Copy everything under the line into a new chat. Describe the dashboard: audience, questions it should answer, and what each visual shows. If you can, attach screenshots or describe the charts in enough detail that a reader can picture them. Do not include confidential figures if they should not leave your workplace; you can describe the shape of the visual and replace real values with similar fictional ones.

---

Critique this dashboard as a data analyst would. Be direct. The goal is a clearer, more honest page, not a redesign for its own sake.

Rules:

- Separate **what works**, **what is confusing or misleading**, and **what is missing**.
- Judge the dashboard against the questions it is supposed to answer, not against a generic “best practice” list.
- Do not invent business rules, targets, or data-quality issues. If a chart *could* be misleading depending on a filter or a calculation, say what you would need to check.
- Comment on: the leading question, visual choice, grain, comparisons (time, target, peer), colour and contrast, titles and units, filters and default views, and whether the number on the page is easy to misuse.
- Flag common problems when you actually see evidence of them: dual axes that hide scale, truncated axes, pie charts with too many slices, a map used where a table would be clearer, KPI cards with no comparison, overcrowding, colour that is the only way to read a value.
- Keep the advice implementable. Each issue should have a suggested change, in priority order.

Produce:

1. **One-sentence verdict** — what the page currently communicates
2. **What works**
3. **Issues** — numbered, each with: the problem, why it matters, a suggested change, and priority (high / medium / low)
4. **Questions I would ask the author or the data owner**
5. **A suggested page structure** — only if a reshuffle would help, sketched as a list of visuals, not a mock in ASCII art unless I ask for one

Context:

- Tool: [Power BI / Excel / Tableau / web / other]
- Audience: [for example, operations supervisor, finance, public]
- Decisions or questions the page should support: [list them]
- Refresh or time grain: [daily, weekly, monthly, unknown]
- Anything that must stay (brand colours, mandated KPIs): [if any]

Source material:

[Describe the pages and visuals, or attach screenshots. Note any filters, default date ranges, and what a click does, if you know.]
