# Instruction files

These are standing instructions — the kind of file you would save as `AGENTS.md` or `CLAUDE.md` in a project, or paste into an assistant's custom / system / project instructions.

Pick **one** file per chat or project. Mixing two roles in the same instructions usually makes the answers messier, not better.

| File | Use it when you want the assistant to… |
| --- | --- |
| [ba-requirements.md](ba-requirements.md) | Gather and write requirements, scope, and acceptance criteria |
| [power-bi-dax.md](power-bi-dax.md) | Help with Power BI models, measures, and DAX |
| [sql-learning-tutor.md](sql-learning-tutor.md) | Teach SQL at your level, with exercises and review |
| [excel-automation.md](excel-automation.md) | Build or tidy Excel work: formulas, Power Query, PivotTables, light automation |
| [job-hunt-cv.md](job-hunt-cv.md) | Tailor a CV or cover note to a job description without inventing experience |
| [html-js-coding.md](html-js-coding.md) | Practise or review HTML, CSS, and JavaScript |

## How to install them

1. Open the file and copy everything.
2. Paste it where your tool keeps long-lived instructions:
   - **Project or custom instructions** in a chat product
   - **`AGENTS.md`** or **`CLAUDE.md`** in the root of a coding project
   - **System prompt** in LM Studio, Open WebUI, or a similar local chat UI
3. In the first user message, say what you are working on and paste the source material (a brief, a job ad, a measure, a snippet).

You can rename a copy to `AGENTS.md` if that is what your coding agent looks for. The content is what matters, not the filename in this repo.

## Editing for yourself

These files are templates. Add your tools, naming conventions, and “never do this” list at the bottom. Do not put passwords, internal system names you should not share, or personal contact details into a public fork.
